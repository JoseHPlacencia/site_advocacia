/**
 * Regras do formulário de contato — o MESMO código valida no navegador e no servidor.
 * Sem dependências, para não pesar no JavaScript da página.
 */
export const LIMITES = { nome: [2, 100], mensagem: [10, 2000], tempoMinimoMs: 3000 } as const;

export type DadosContato = {
  nome: string;
  email: string;
  telefone: string;
  mensagem: string;
  consentimento: boolean;
};

export type Erros = Partial<Record<keyof DadosContato, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Só dígitos; aceita 10 ou 11 dígitos (DDD + número), com ou sem +55. */
export function digitosTelefone(v: string): string {
  const d = v.replace(/\D/g, '');
  return d.length > 11 && d.startsWith('55') ? d.slice(2) : d;
}

export function formatarTelefone(v: string): string {
  const d = digitosTelefone(v).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function normalizar(entrada: Record<string, unknown>): DadosContato {
  const s = (k: string) => (typeof entrada[k] === 'string' ? (entrada[k] as string).trim() : '');
  const c = entrada.consentimento;
  return {
    nome: s('nome').replace(/\s+/g, ' '),
    email: s('email').toLowerCase(),
    telefone: s('telefone'),
    mensagem: s('mensagem'),
    consentimento: c === true || c === 'on' || c === 'true',
  };
}

export function validar(d: DadosContato): Erros {
  const e: Erros = {};
  const [nMin, nMax] = LIMITES.nome;
  const [mMin, mMax] = LIMITES.mensagem;

  if (!d.nome) e.nome = 'Informe seu nome.';
  else if (d.nome.length < nMin) e.nome = 'O nome parece incompleto.';
  else if (d.nome.length > nMax) e.nome = `Use no máximo ${nMax} caracteres.`;

  if (!d.email) e.email = 'Informe seu e-mail.';
  else if (!EMAIL.test(d.email) || d.email.length > 254) e.email = 'Informe um e-mail válido, por exemplo nome@dominio.com.br.';

  if (d.telefone) {
    const n = digitosTelefone(d.telefone).length;
    if (n < 10 || n > 11) e.telefone = 'Informe o telefone com DDD, por exemplo (11) 90000-0000.';
  }

  if (!d.mensagem) e.mensagem = 'Escreva uma mensagem.';
  else if (d.mensagem.length < mMin) e.mensagem = `Escreva pelo menos ${mMin} caracteres.`;
  else if (d.mensagem.length > mMax) e.mensagem = `Use no máximo ${mMax} caracteres.`;

  if (!d.consentimento) e.consentimento = 'É preciso concordar com a Política de Privacidade para enviar.';

  return e;
}
