import { ficticio as F } from '@/lib/ficticio';
import { SobreSchema } from './schema';

/** Trajetória — NÃO inventar dados: os colchetes indicam o que a advogada deve fornecer. */
export const sobre = SobreSchema.parse({
  biografia: [
    F('[Parágrafo sobre a trajetória da advogada: origem, motivação pela advocacia e momento atual da carreira.]'),
    F('[Segundo parágrafo opcional: como a experiência acumulada se reflete no atendimento atual.]'),
  ],
  formacao: [{ titulo: F('[Graduação em Direito]'), instituicao: F('[Instituição]'), ano: F('[Ano]') }],
  especializacoes: [
    { titulo: F('[Especialização em ___]'), instituicao: F('[Instituição]'), ano: F('[Ano]') },
    { titulo: F('[Especialização em ___]'), instituicao: F('[Instituição]'), ano: F('[Ano]') },
  ],
  cursos: [
    { titulo: F('[Curso relevante]'), instituicao: F('[Instituição]'), ano: F('[Ano]') },
    { titulo: F('[Curso relevante]'), instituicao: F('[Instituição]'), ano: F('[Ano]') },
  ],
  experiencia: [
    { periodo: F('[Período]'), atuacao: F('[Atuação ou cargo]'), local: F('[Local]') },
    { periodo: F('[Período]'), atuacao: F('[Atuação ou cargo]'), local: F('[Local]') },
  ],
  filosofia: F(
    'Cada caso é analisado de forma individual, com explicação clara das possibilidades, dos riscos e dos próximos passos.',
  ),
  pilares: [
    { titulo: F('Escuta atenta'), texto: F('Compreender a situação por completo antes de qualquer orientação.') },
    { titulo: F('Comunicação clara'), texto: F('Explicações em linguagem acessível, sem jargões desnecessários.') },
    { titulo: F('Acompanhamento próximo'), texto: F('Retorno sobre cada etapa, do primeiro contato ao encerramento.') },
  ],
});
