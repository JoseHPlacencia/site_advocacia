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

export const areasPagina = {
  hero: { titulo: 'Áreas de', tituloItalico: 'atuação' },
  intro: {
    rotulo: 'Visão geral',
    linhas: ['Assuntos atendidos', 'em *cada área*'],
    texto: 'Abaixo estão as áreas em que o atendimento é oferecido, com os principais assuntos e os tipos de demanda de cada uma. A lista é informativa e não esgota todas as situações possíveis.',
    indice: 'Nesta página',
  },
  contatoArea: 'Falar sobre esta área',
  mensagemArea: (area: string) => `Olá, vim pelo site e gostaria de uma orientação sobre ${area}.`,
  naoEncontrou: {
    titulo: 'Sua situação não está listada?',
    texto: 'Entre em contato para verificar se a questão está dentro das áreas de atendimento ou, se for o caso, receber uma indicação de como buscar orientação adequada.',
  },
};

export const servicosPagina = {
  hero: { titulo: 'Serviços', tituloItalico: 'jurídicos' },
  intro: {
    rotulo: 'Como posso ajudar',
    linhas: ['Serviços', 'e *atividades*'],
    texto: 'Cada serviço é adaptado à situação apresentada. As atividades listadas descrevem, de forma geral, o que costuma fazer parte de cada um.',
  },
  modalidades: {
    rotulo: 'Modalidades',
    linhas: ['Presencial', 'ou *online*'],
    presencial: {
      titulo: 'Atendimento presencial',
      itens: ['No escritório, com hora marcada', 'Ambiente reservado para a conversa', 'Possibilidade de levar documentos físicos'],
    },
    online: {
      titulo: 'Atendimento online',
      itens: ['Por videochamada, de qualquer cidade', 'Envio de documentos em formato digital', 'Mesmo cuidado e sigilo do presencial'],
    },
  },
  primeiroContato: {
    rotulo: 'Primeiro contato',
    linhas: ['Como funciona', 'o *primeiro contato*'],
    passos: [
      { titulo: 'Mensagem inicial', texto: 'Envie uma mensagem pelo WhatsApp ou pelo formulário com um breve resumo da situação.' },
      { titulo: 'Agendamento', texto: 'O retorno é feito para combinar data, horário e modalidade da conversa.' },
      { titulo: 'Conversa inicial', texto: 'Momento para entender a situação em detalhes. Se possível, tenha em mãos os documentos relacionados.' },
      { titulo: 'Orientação e proposta', texto: 'Você recebe uma explicação sobre os caminhos possíveis e, se houver continuidade, uma proposta de honorários por escrito.' },
    ],
    aviso: 'O envio de mensagens pelo site não estabelece, por si só, uma relação de representação jurídica. Evite enviar informações sensíveis antes do primeiro contato.',
  },
};

export const contatoPagina = {
  hero: { titulo: 'Entre em', tituloItalico: 'contato' },
  canais: {
    rotulo: 'Canais de atendimento',
    linhas: ['Fale pelo canal', 'de sua *preferência*'],
    texto: 'Para agendar um atendimento ou tirar dúvidas sobre o funcionamento, use o WhatsApp, o e-mail ou o formulário.',
  },
  form: {
    rotulo: 'Formulário',
    titulo: 'Envie uma mensagem',
    texto: 'Descreva brevemente a situação. Não é necessário enviar documentos neste momento.',
    privacidade:
      'Os dados informados são usados apenas para responder ao seu contato e não são compartilhados com terceiros nem utilizados para outras finalidades.',
    sucesso: { titulo: 'Mensagem enviada.', texto: 'Obrigado pelo contato. O retorno será feito pelo e-mail ou telefone informado.' },
    erroGeral: 'Não foi possível enviar.',
    alternativa: 'Se preferir, fale pelo WhatsApp.',
  },
  mapa: {
    rotulo: 'Localização',
    aviso: 'O mapa é fornecido pelo Google e só é carregado se você clicar no botão abaixo. Ao carregá-lo, o Google pode coletar dados de navegação.',
    botao: 'Carregar mapa',
    abrir: 'Abrir no Google Maps',
  },
};
