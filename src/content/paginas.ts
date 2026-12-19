/**
 * Textos institucionais das seções (títulos, introduções, chamadas).
 * Não são dados da advogada: são redação sugerida, sóbria e informativa (Provimento 205/2021),
 * e devem ser aprovados por ela. Em `linhas`, *texto* vira itálico de ênfase.
 */
export const home = {
  hero: {
    cantoSupEsq: ['Advocacia'],
    cantoSupDir: ['Orientação jurídica', 'com clareza, ética', 'e atenção ao detalhe.'],
    cantoInfEsq: ['Atendimento presencial', 'e online'],
    ctaAreas: 'Áreas de atuação',
    ctaWhatsapp: 'WhatsApp',
  },
  areas: {
    rotulo: 'Áreas de atuação',
    linhas: ['Atuação jurídica', 'com *atenção a cada caso*'],
    intro: 'Conheça as áreas em que o atendimento é oferecido e os principais assuntos de cada uma.',
    link: 'Ver todas as áreas',
  },
  abordagem: {
    rotulo: 'Abordagem e atendimento',
    linhas: ['Um atendimento', 'próximo e *transparente*'],
    modalidadesTitulo: 'Modalidades de atendimento',
    modalidades: {
      presencial: { titulo: 'Presencial', texto: 'No escritório, com horário agendado.' },
      online: { titulo: 'Online', texto: 'Por videochamada, com a mesma atenção do atendimento presencial.' },
    },
    link: 'Conhecer a trajetória',
  },
  cta: {
    rotulo: 'Contato',
    linhas: ['Precisa de orientação', 'jurídica? *Agende um atendimento.*'],
    texto: 'Explique brevemente sua situação. O retorno é feito para agendar uma conversa inicial.',
    botaoWhatsapp: 'Conversar no WhatsApp',
    botaoContato: 'Outras formas de contato',
  },
};

export const sobrePagina = {
  hero: { titulo: 'Sobre', tituloItalico: 'mim' },
  intro: { rotulo: 'Apresentação' },
  formacao: {
    rotulo: 'Formação',
    linhas: ['Formação acadêmica', 'e *especializações*'],
    grupos: { formacao: 'Graduação', especializacoes: 'Especializações', cursos: 'Cursos relevantes' },
  },
  experiencia: { rotulo: 'Experiência', linhas: ['Trajetória', '*profissional*'] },
  filosofia: { rotulo: 'Filosofia de trabalho' },
  atendimento: {
    rotulo: 'Abordagem de atendimento',
    linhas: ['Como o atendimento', '*acontece*'],
  },
};
