import { z } from 'astro/zod';

const texto = z.string().trim().min(1);

export const SiteSchema = z.object({
  nome: texto,
  nomeExibicao: texto,
  monograma: texto.max(3),
  oab: z.object({ uf: z.string().length(2), numero: texto }),
  frase: texto,
  descricao: texto,
  contato: z.object({
    whatsapp: z.string().regex(/^\d{12,13}$/, 'WhatsApp: só dígitos com DDI, ex.: 5511900000000'),
    whatsappExibicao: texto,
    whatsappMensagem: texto,
    email: z.email(),
    horarios: z.array(texto).min(1),
    modalidades: z.array(z.enum(['presencial', 'online'])).min(1),
  }),
  endereco: z
    .object({
      logradouro: texto,
      complemento: z.string().optional(),
      bairro: texto,
      cidade: texto,
      uf: z.string().length(2),
      cep: texto,
      mapsQuery: texto,
    })
    .nullable(),
  redes: z.array(z.object({ nome: texto, url: z.url(), icone: texto })),
  seo: z.object({ titulo: texto, descricao: texto.max(170) }),
});

export const ItemFormacaoSchema = z.object({ titulo: texto, instituicao: texto, ano: texto });

export const SobreSchema = z.object({
  biografia: z.array(texto).min(1),
  formacao: z.array(ItemFormacaoSchema),
  especializacoes: z.array(ItemFormacaoSchema),
  cursos: z.array(ItemFormacaoSchema),
  experiencia: z.array(z.object({ periodo: texto, atuacao: texto, local: texto })),
  filosofia: texto,
  pilares: z.array(z.object({ titulo: texto, texto })).length(3),
});

export const AreaSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  nome: texto,
  icone: texto,
  ativo: z.boolean(),
  resumo: texto,
  assuntos: z.array(texto).min(1),
  demandas: z.array(texto).min(1),
});

export const ServicoSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  nome: texto,
  icone: texto,
  ativo: z.boolean(),
  resumo: texto,
  atividades: z.array(texto).min(1),
});

export type Site = z.infer<typeof SiteSchema>;
export type Sobre = z.infer<typeof SobreSchema>;
export type Area = z.infer<typeof AreaSchema>;
export type Servico = z.infer<typeof ServicoSchema>;
