import { ficticio as F } from '@/lib/ficticio';
import { AreaSchema } from './schema';

/**
 * Áreas de atuação. Só aparecem no site as que têm `ativo: true`.
 * NÃO presumir: ativar apenas as áreas confirmadas pela advogada.
 * Ícones: nomes do Lucide (https://lucide.dev/icons).
 */
const todas = AreaSchema.array().parse([
  {
    slug: 'direito-civil',
    nome: 'Direito Civil',
    icone: 'scale',
    ativo: F(true),
    resumo: F('Orientação e atuação em questões que envolvem direitos, obrigações e relações entre pessoas.'),
    assuntos: [F('Contratos em geral'), F('Responsabilidade civil'), F('Questões possessórias e de propriedade'), F('Cobranças e obrigações')],
    demandas: [F('Consultas e pareceres'), F('Negociações extrajudiciais'), F('Ações judiciais')],
  },
  {
    slug: 'direito-de-familia',
    nome: 'Direito de Família',
    icone: 'users',
    ativo: F(true),
    resumo: F('Condução cuidadosa de questões familiares, com atenção às pessoas envolvidas.'),
    assuntos: [F('Divórcio e dissolução de união estável'), F('Guarda e convivência'), F('Pensão alimentícia'), F('Inventário e partilha')],
    demandas: [F('Acordos consensuais'), F('Mediação'), F('Ações judiciais')],
  },
  {
    slug: 'direito-do-consumidor',
    nome: 'Direito do Consumidor',
    icone: 'shopping-bag',
    ativo: F(true),
    resumo: F('Orientação sobre direitos nas relações de consumo de produtos e serviços.'),
    assuntos: [F('Produtos e serviços com defeito'), F('Cobranças indevidas'), F('Contratos bancários'), F('Planos de saúde')],
    demandas: [F('Reclamações administrativas'), F('Notificações'), F('Ações judiciais')],
  },
  {
    slug: 'direito-previdenciario',
    nome: 'Direito Previdenciário',
    icone: 'shield-check',
    ativo: F(true),
    resumo: F('Análise e acompanhamento de pedidos e benefícios junto à Previdência Social.'),
    assuntos: [F('Aposentadorias'), F('Auxílios e pensões'), F('Benefício assistencial (BPC/LOAS)'), F('Revisão de benefícios')],
    demandas: [F('Planejamento previdenciário'), F('Requerimentos administrativos'), F('Ações judiciais')],
  },
  {
    slug: 'direito-trabalhista',
    nome: 'Direito Trabalhista',
    icone: 'briefcase',
    ativo: F(false),
    resumo: F('Orientação em questões relacionadas às relações de trabalho.'),
    assuntos: [F('Verbas rescisórias'), F('Jornada e horas extras'), F('Vínculo empregatício')],
    demandas: [F('Consultas'), F('Acordos'), F('Reclamações trabalhistas')],
  },
  {
    slug: 'direito-empresarial',
    nome: 'Direito Empresarial',
    icone: 'building',
    ativo: F(false),
    resumo: F('Apoio jurídico a empresas em sua estrutura e em suas relações comerciais.'),
    assuntos: [F('Constituição e alteração de sociedades'), F('Contratos empresariais'), F('Acordos de sócios')],
    demandas: [F('Consultoria contínua'), F('Elaboração de documentos'), F('Ações judiciais')],
  },
]);

export const areas = todas.filter((a) => a.ativo);
