/**
 * POST /api/contato — única rota serverless do site.
 * Camadas antispam: honeypot · tempo mínimo de preenchimento · limite por IP · Cloudflare Turnstile.
 * Envio: Resend (API REST). Nenhum dado é armazenado — a mensagem vai direto para o e-mail da advogada.
 *
 * Sem RESEND_API_KEY em desenvolvimento, o envio é SIMULADO (registrado no console do servidor).
 * Sem RESEND_API_KEY em produção, responde erro 503 — nunca finge que enviou.
 * Funciona com e sem JavaScript: com `Accept: application/json` responde JSON; sem, redireciona.
 */
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { normalizar, validar, LIMITES, formatarTelefone, type Erros } from '@/lib/contato';
import { site } from '@/content/site';
import { url } from '@/lib/url';

export const prerender = false;

const JANELA_MS = 10 * 60 * 1000;
const MAX_POR_JANELA = 8;
const tentativas = new Map<string, number[]>(); // melhor esforço: memória da instância serverless

function limitado(ip: string): boolean {
  const agora = Date.now();
  const lista = (tentativas.get(ip) ?? []).filter((t) => agora - t < JANELA_MS);
  lista.push(agora);
  tentativas.set(ip, lista);
  return lista.length > MAX_POR_JANELA;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

async function turnstileOk(token: string, ip: string, secret: string): Promise<boolean> {
  const body = new URLSearchParams({ secret, response: token, remoteip: ip });
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const j = (await r.json()) as { success?: boolean };
  return j.success === true;
}

export const POST: APIRoute = async ({ request, clientAddress, redirect }) => {
  const querJson = (request.headers.get('accept') ?? '').includes('application/json');
  const responder = (status: number, payload: { ok: boolean; message: string; errors?: Erros; simulado?: boolean }) =>
    querJson
      ? new Response(JSON.stringify(payload), { status, headers: { 'content-type': 'application/json; charset=utf-8' } })
      : redirect(url(`/contato#${payload.ok ? "envio-ok" : "envio-erro"}`), 303);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return responder(400, { ok: false, message: 'Requisição inválida.' });
  }
  const bruto = Object.fromEntries(form.entries());

  // 1. Honeypot: campo invisível para pessoas. Se preenchido, finge sucesso para não ensinar o robô.
  if (typeof bruto._gotcha === 'string' && bruto._gotcha.trim() !== '') {
    return responder(200, { ok: true, message: 'Mensagem enviada.' });
  }
  // 2. Tempo mínimo entre abrir a página e enviar
  const inicio = Number(bruto.ts);
  if (!Number.isFinite(inicio) || Date.now() - inicio < LIMITES.tempoMinimoMs) {
    return responder(400, { ok: false, message: 'Envio muito rápido. Aguarde alguns segundos e tente novamente.' });
  }
  // 3. Limite por IP
  const ip = clientAddress ?? 'desconhecido';
  if (limitado(ip)) {
    return responder(429, { ok: false, message: 'Muitas tentativas em pouco tempo. Tente novamente mais tarde ou use o WhatsApp.' });
  }
  // 4. Validação (mesmas regras do navegador)
  const dados = normalizar(bruto);
  const errors = validar(dados);
  if (Object.keys(errors).length) {
    return responder(422, { ok: false, message: 'Revise os campos destacados.', errors });
  }
  // 5. Turnstile (quando configurado)
  const turnstileSecret = getSecret('TURNSTILE_SECRET_KEY');
  if (turnstileSecret) {
    const token = typeof bruto['cf-turnstile-response'] === 'string' ? bruto['cf-turnstile-response'] : '';
    if (!token || !(await turnstileOk(token, ip, turnstileSecret).catch(() => false))) {
      return responder(400, { ok: false, message: 'Não foi possível confirmar a verificação antispam. Recarregue a página e tente novamente.' });
    }
  }

  // 6. Envio
  const apiKey = getSecret('RESEND_API_KEY');
  const para = getSecret('CONTACT_TO_EMAIL') || site.contato.email;
  const de = getSecret('CONTACT_FROM_EMAIL');
  const tel = dados.telefone ? formatarTelefone(dados.telefone) : 'não informado';

  if (!apiKey || !de) {
    if (import.meta.env.DEV) {
      console.info('[contato] ENVIO SIMULADO (configure RESEND_API_KEY e CONTACT_FROM_EMAIL):', { ...dados, telefone: tel });
      return responder(200, { ok: true, message: 'Mensagem enviada (simulação de desenvolvimento).', simulado: true });
    }
    console.error('[contato] Envio não configurado: faltam RESEND_API_KEY/CONTACT_FROM_EMAIL.');
    return responder(503, { ok: false, message: 'O envio está temporariamente indisponível. Use o WhatsApp ou o e-mail.' });
  }

  const html = `
    <h2 style="font-family:Georgia,serif">Nova mensagem pelo site</h2>
    <p><strong>Nome:</strong> ${esc(dados.nome)}<br>
    <strong>E-mail:</strong> ${esc(dados.email)}<br>
    <strong>Telefone:</strong> ${esc(tel)}</p>
    <p style="white-space:pre-wrap">${esc(dados.mensagem)}</p>
    <hr><p style="color:#5a6372;font-size:12px">Consentimento com a Política de Privacidade registrado em ${new Date().toISOString()}.</p>`;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: de,
        to: [para],
        reply_to: dados.email,
        subject: `Contato pelo site — ${dados.nome}`,
        html,
        text: `Nome: ${dados.nome}\nE-mail: ${dados.email}\nTelefone: ${tel}\n\n${dados.mensagem}`,
      }),
    });
    if (!r.ok) throw new Error(`Resend ${r.status}`);
  } catch (err) {
    console.error('[contato] Falha no envio:', err);
    return responder(502, { ok: false, message: 'Não foi possível enviar agora. Tente novamente em instantes ou use o WhatsApp.' });
  }

  return responder(200, { ok: true, message: 'Mensagem enviada.' });
};

export const ALL: APIRoute = () => new Response('Método não permitido', { status: 405, headers: { Allow: 'POST' } });
