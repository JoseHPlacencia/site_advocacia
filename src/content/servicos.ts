import { ficticio as F } from '@/lib/ficticio';
import { ServicoSchema } from './schema';

/** Serviços. Linguagem informativa — sem promessas de resultado. */
const todos = ServicoSchema.array().parse([
  {
    slug: 'consultoria-juridica',
    nome: 'Consultoria jurídica',
    icone: 'message-square-text',
    ativo: F(true),
    resumo: F('Análise de uma situação específica e orientação sobre os caminhos possíveis.'),
    atividades: [F('Reunião para entendimento do caso'), F('Análise da legislação aplicável'), F('Orientação sobre alternativas e riscos')],
  },
  {
    slug: 'assessoria-juridica',
    nome: 'Assessoria jurídica',
    icone: 'handshake',
    ativo: F(true),
    resumo: F('Acompanhamento jurídico contínuo para demandas recorrentes.'),
    atividades: [F('Suporte em decisões do dia a dia'), F('Revisão periódica de documentos'), F('Acompanhamento de prazos')],
  },
  {
    slug: 'analise-de-documentos',
    nome: 'Análise de documentos',
    icone: 'file-search',
    ativo: F(true),
    resumo: F('Leitura técnica de contratos e documentos antes de assinar ou decidir.'),
    atividades: [F('Identificação de cláusulas sensíveis'), F('Apontamento de riscos'), F('Sugestões de ajustes')],
  },
  {
    slug: 'elaboracao-de-contratos',
    nome: 'Elaboração de contratos',
    icone: 'file-pen-line',
    ativo: F(true),
    resumo: F('Redação de contratos adequados à situação de cada cliente.'),
    atividades: [F('Levantamento das necessidades'), F('Redação e revisão'), F('Ajustes após negociação')],
  },
  {
    slug: 'processos-judiciais',
    nome: 'Atuação em processos judiciais',
    icone: 'landmark',
    ativo: F(true),
    resumo: F('Representação em processos, com informação sobre cada andamento.'),
    atividades: [F('Elaboração de peças processuais'), F('Acompanhamento de audiências'), F('Comunicação sobre andamentos')],
  },
  {
    slug: 'orientacao-preventiva',
    nome: 'Orientação jurídica preventiva',
    icone: 'shield',
    ativo: F(true),
    resumo: F('Orientação antes que uma questão se torne um conflito.'),
    atividades: [F('Avaliação de situações de risco'), F('Recomendações práticas'), F('Revisão de rotinas e documentos')],
  },
]);

export const servicos = todos.filter((s) => s.ativo);
