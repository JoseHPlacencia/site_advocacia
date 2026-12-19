import { ficticio as F } from '@/lib/ficticio';
import { SiteSchema } from './schema';

/** Dados gerais da advogada. TUDO aqui é fictício até ser substituído. */
export const site = SiteSchema.parse({
  nome: F('Helena Duarte Vasconcelos'),
  nomeExibicao: F('Helena Vasconcelos'),
  monograma: F('HV'),
  oab: { uf: F('SP'), numero: F('000.000') },
  frase: F('Orientação jurídica com clareza, ética e atenção a cada detalhe.'),
  descricao: F(
    'Atendimento jurídico individualizado, com escuta atenta e comunicação transparente em todas as etapas.',
  ),
  contato: {
    whatsapp: F('5511900000000'),
    whatsappExibicao: F('(11) 90000-0000'),
    whatsappMensagem: 'Olá, vim pelo site e gostaria de agendar um atendimento.',
    email: F('contato@exemplo.adv.br'),
    horarios: [F('Segunda a sexta, 9h às 18h'), 'Atendimento com hora marcada'],
    modalidades: ['presencial', 'online'],
  },
  endereco: {
    logradouro: F('Av. Exemplo, 1000'),
    complemento: F('Sala 000'),
    bairro: F('Bairro Exemplo'),
    cidade: F('São Paulo'),
    uf: F('SP'),
    cep: F('00000-000'),
    mapsQuery: F('Avenida Paulista, São Paulo'),
  },
  redes: [
    { nome: 'Instagram', url: F('https://instagram.com/exemplo'), icone: 'instagram' },
    { nome: 'LinkedIn', url: F('https://linkedin.com/in/exemplo'), icone: 'linkedin' },
  ],
  seo: {
    titulo: F('Helena Vasconcelos · Advocacia'),
    descricao: F(
      'Advocacia com atendimento individualizado, presencial e online. Conheça as áreas de atuação e agende um atendimento.',
    ),
  },
});

export const oabTexto = `OAB/${site.oab.uf} ${site.oab.numero}`;
