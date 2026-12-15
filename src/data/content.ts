export const CONTACT = {
  name: 'Douglas Leão',
  shortName: 'Douglas Leão',
  title: 'Fisioterapeuta e Osteopata',
  specialty: 'Fisioterapia · Osteopatia · Neurociência aplicada à dor',
  city: 'Arapiraca, AL',
  coverage: 'Presencial em Arapiraca/AL · Online para todo o Brasil',
  addressLine1: 'Espaço Vincular - Metropolitan',
  addressLine2: 'Av. Deputada Ceci Cunha, 1179, Piso 1, Sala 109',
  addressDistrict: 'Novo Horizonte, Arapiraca/AL',
  addressFull:
    'Espaço Vincular - Metropolitan, Av. Deputada Ceci Cunha, 1179, Piso 1, Sala 109, Novo Horizonte, Arapiraca/AL',
  hoursWeek: 'Segunda a sexta: 08:00–18:00',
  hoursWeekend: 'Sábado e domingo: fechado',
  whatsappPresencialNumber: '5582998132482',
  whatsappPresencialFormatted: '(82) 99813-2482',
  whatsappPresencialUrl:
    'https://wa.me/5582998132482?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta%20presencial%20em%20Arapiraca.',
  whatsappOnlineNumber: '5587991331111',
  whatsappOnlineFormatted: '(87) 99133-1111',
  whatsappOnlineUrl:
    'https://wa.me/5587991331111?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20gostaria%20de%20saber%20como%20funciona%20o%20atendimento%20online.',
  instagramUrl: 'https://www.instagram.com/douglasleaofisio/',
  instagramHandle: '@douglasleaofisio',
  googleBusinessName: 'Douglas Leão Fisioterapeuta - Osteopatia',
  googleRating: '5,0',
  googleReviewsCount: 22,
};

export function getPresencialWhatsAppUrl(message?: string): string {
  if (!message) return CONTACT.whatsappPresencialUrl;
  return `https://wa.me/${CONTACT.whatsappPresencialNumber}?text=${encodeURIComponent(message)}`;
}

export function getOnlineWhatsAppUrl(message?: string): string {
  if (!message) return CONTACT.whatsappOnlineUrl;
  return `https://wa.me/${CONTACT.whatsappOnlineNumber}?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: string;
  eyebrow: string;
  title: string;
  paragraph1: string;
  paragraph2: string;
  image: string;
  imageAlt: string;
  modeLabel: string;
  whatsappUrl: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'coluna',
    eyebrow: 'REFERÊNCIA NO TRATAMENTO DA COLUNA',
    title: 'Dores da coluna',
    paragraph1:
      'Investigação minuciosa de dores cervicais, torácicas e lombares, irradiações para braços ou pernas e travamentos recorrentes que impedem você de trabalhar ou dormir bem.',
    paragraph2:
      'A combinação de raciocínio osteopático e neurociência aplicada à dor identifica a origem real da sobrecarga e devolve mobilidade sem depender de protocolos repetitivos.',
    image: '/src/assets/images/douglas_osteopatia_coluna_1797350667523.jpg',
    imageAlt: 'Douglas Leão aplicando terapia manual osteopática na coluna em consultório',
    modeLabel: 'Presencial em Arapiraca · Online para todo o Brasil',
    whatsappUrl: getPresencialWhatsAppUrl(
      'Olá, vim pelo site e gostaria de agendar uma consulta para dor na coluna.'
    ),
  },
  {
    id: 'musculares',
    eyebrow: 'FUNÇÃO E MOVIMENTO',
    title: 'Dores musculares e musculoesqueléticas',
    paragraph1:
      'Avaliação precisa para sobrecargas musculares, dores articulares em ombro, quadril e joelho, limitações de movimento e tensões persistentes que retornam mesmo após repouso.',
    paragraph2:
      'O tratamento integra técnicas manuais direcionadas e movimento terapêutico dosado para restaurar a função dos tecidos e evitar que a dor volte a limitar sua rotina.',
    image: '/src/assets/images/douglas_dor_muscular_1797350667844.jpg',
    imageAlt: 'Douglas Leão realizando avaliação musculoesquelética de joelho em clínica',
    modeLabel: 'Presencial em Arapiraca · Online para todo o Brasil',
    whatsappUrl: getPresencialWhatsAppUrl(
      'Olá, vim pelo site e gostaria de agendar uma consulta para dores musculares e musculoesqueléticas.'
    ),
  },
  {
    id: 'cronicas',
    eyebrow: 'DESDE 2013 ESTUDANDO DOR',
    title: 'Dores crônicas',
    paragraph1:
      'Atendimento especializado para quem convive com dor há meses ou anos e já passou por vários tratamentos sem resposta consistente.',
    paragraph2:
      'Com base em Neurociências Modernas aplicadas à dor e prática clínica baseada em evidências, cada conduta respeita seu histórico, reduz a hipersensibilidade e reconstrói sua confiança para se mover.',
    image: '/src/assets/images/douglas_avaliacao_clinica_1797350667150.jpg',
    imageAlt: 'Douglas Leão avaliando paciente com dor cervical e de ombro em clínica',
    modeLabel: 'Presencial em Arapiraca · Online para todo o Brasil',
    whatsappUrl: getPresencialWhatsAppUrl(
      'Olá, vim pelo site e gostaria de agendar uma avaliação para dor crônica.'
    ),
  },
  {
    id: 'osteopatia',
    eyebrow: 'ESPECIALIZAÇÃO EM OSTEOPATIA',
    title: 'Osteopatia',
    paragraph1:
      'Abordagem clínica global que avalia como articulações, músculos, fáscias e postura interagem entre si, buscando o ponto exato que está mantendo o ciclo doloroso.',
    paragraph2:
      'Sem massagens genéricas nem sessões intermináveis: manobras específicas e individualizadas que vão direto à causa mecânica para resultados objetivos desde os primeiros encontros.',
    image: '/assets/aistudio/foto_9a8ca65c.png',
    imageAlt: 'Douglas Leão, fisioterapeuta e osteopata, em ambiente clínico acolhedor',
    modeLabel: 'Atendimento presencial no Espaço Vincular - Metropolitan',
    whatsappUrl: getPresencialWhatsAppUrl(
      'Olá, vim pelo site e gostaria de agendar uma consulta de Osteopatia presencial em Arapiraca.'
    ),
  },
  {
    id: 'neurociencia',
    eyebrow: 'CIÊNCIA, PRÁTICA E ACOLHIMENTO',
    title: 'Neurociência aplicada à dor',
    paragraph1:
      'A dor envolve muito mais do que estruturas físicas: compreender como o sistema nervoso processa sinais, sobrecargas e proteção é essencial para destravar quadros complexos.',
    paragraph2:
      'Com escuta atenta e explicação clara, você entende o que realmente está acontecendo no seu corpo e participa de um plano seguro, centrado em você.',
    image: '/src/assets/images/douglas_neurociencia_dor_1797350668779.jpg',
    imageAlt: 'Douglas Leão explicando funcionamento da coluna e neurociência da dor ao paciente',
    modeLabel: 'Presencial em Arapiraca · Online para todo o Brasil',
    whatsappUrl: getOnlineWhatsAppUrl(
      'Olá, vim pelo site e gostaria de saber mais sobre a abordagem com Neurociência aplicada à dor.'
    ),
  },
  {
    id: 'online',
    eyebrow: 'PARA TODO O BRASIL E EXTERIOR',
    title: 'Atendimento presencial e online',
    paragraph1:
      'Em Arapiraca, atendo no Espaço Vincular - Metropolitan com estrutura completa e horário reservado exclusivamente para você.',
    paragraph2:
      'Para quem está em outras cidades do Brasil ou até em outro país, o atendimento online segue um protocolo estruturado com triagem, teleconsulta, testes guiados por vídeo e plano personalizado.',
    image: '/src/assets/images/douglas_atendimento_online_1797350668889.jpg',
    imageAlt: 'Douglas Leão realizando teleconsulta de fisioterapia online por vídeo',
    modeLabel: 'Atendimento online para todo o Brasil',
    whatsappUrl: CONTACT.whatsappOnlineUrl,
  },
];

export const PAIN_BARRIERS = [
  {
    title: 'Já tentou outros tratamentos sem resultado duradouro',
    description:
      'Massagens rápidas, protocolos padronizados e sessões apressadas aliviam por poucas horas, mas a dor volta porque a origem real não foi investigada.',
  },
  {
    title: 'Dor na coluna que trava a rotina e o sono',
    description:
      'Desconfortos na cervical, torácica ou lombar, com ou sem irradiação, que limitam movimentos simples, trabalho e descanso.',
  },
  {
    title: 'Dores musculares e crônicas persistentes',
    description:
      'Quando a dor permanece por semanas ou meses, o corpo passa a evitar movimentos e a insegurança aumenta a cada nova crise.',
  },
  {
    title: 'Medo de ficar refém de retornos intermináveis',
    description:
      'Você procura um diagnóstico funcional claro, atendimento individualizado e um plano objetivo para recuperar sua autonomia com segurança.',
  },
];

export const FORMATIONS = [
  'Fisioterapeuta formado pela UNCISAL (2012)',
  'Atuação dedicada ao tratamento da dor desde 2013',
  'Especialização em Educação na Saúde para Preceptores do SUS — Sírio-Libanês (2014)',
  'Especialização em Osteopatia (2016)',
  'Formação em Neurociências Modernas aplicadas à dor',
  'Especializado em dores crônicas e referência no tratamento da coluna',
];

export interface CareCardItem {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const CARE_CARDS: CareCardItem[] = [
  {
    title: 'Direto à causa da dor',
    description:
      'Nada de massagem genérica ou sessões repetitivas: o foco é investigar o que mantém o sintoma e intervir com precisão.',
    image: '/src/assets/images/douglas_osteopatia_coluna_1797350667523.jpg',
    imageAlt: 'Douglas Leão realizando abordagem osteopática na coluna',
  },
  {
    title: 'Neurociência + Osteopatia',
    description:
      'Mais de 14 anos de experiência unindo raciocínio osteopático e neurociência moderna aplicada à dor.',
    image: '/src/assets/images/douglas_neurociencia_dor_1797350668779.jpg',
    imageAlt: 'Douglas Leão explicando plano baseado em neurociência da dor',
  },
  {
    title: 'Avaliação individual e atenta',
    description:
      'Ciência, prática e acolhimento com o paciente sempre no centro das decisões clínicas.',
    image: '/src/assets/images/douglas_avaliacao_clinica_1797350667150.jpg',
    imageAlt: 'Douglas Leão avaliando mobilidade cervical de paciente',
  },
  {
    title: 'Presencial no Espaço Vincular',
    description:
      'Consultório estruturado no Metropolitan, em Arapiraca/AL, com atendimento de segunda a sexta, das 08:00 às 18:00.',
    image: '/assets/aistudio/foto_9a8ca65c.png',
    imageAlt: 'Douglas Leão sorrindo em consultório moderno',
  },
  {
    title: 'Online para todo o Brasil',
    description:
      'Protocolo estruturado em 6 etapas por vídeo para quem busca acompanhamento especializado à distância.',
    image: '/src/assets/images/douglas_atendimento_online_1797350668889.jpg',
    imageAlt: 'Douglas Leão conduzindo teleconsulta de fisioterapia online',
  },
];

export const ONLINE_STEPS = [
  {
    step: '01',
    title: 'Triagem minuciosa antes da consulta',
    description:
      'Antes de confirmar o agendamento, analisamos o seu caso com critério para verificar se ele pode ser conduzido on-line com segurança ou se exige avaliação presencial.',
  },
  {
    step: '02',
    title: 'Questionários pré-avaliativos',
    description:
      'Você preenche questionários estruturados sobre seu histórico clínico, sintomas, limitações do dia a dia e expectativas em relação ao tratamento.',
  },
  {
    step: '03',
    title: 'Teleconsulta detalhada',
    description:
      'No encontro por vídeo, realizamos uma escuta clínica aprofundada com análise minuciosa das respostas que você enviou previamente.',
  },
  {
    step: '04',
    title: 'Testes e movimentos guiados por vídeo',
    description:
      'Você executa movimentos e testes específicos sob orientação ao vivo para avaliarmos mobilidade, comportamento dos sintomas e a origem da dor.',
  },
  {
    step: '05',
    title: 'Plano personalizado por e-mail e WhatsApp',
    description:
      'Após a avaliação, você recebe seu plano terapêutico individualizado de forma clara e organizada por e-mail e WhatsApp.',
  },
  {
    step: '06',
    title: 'Exercícios em casa, no seu próprio ritmo',
    description:
      'Você coloca as orientações em prática no conforto da sua casa, com segurança, autonomia e progressão respeitando o seu ritmo.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Como funciona o atendimento presencial em Arapiraca?',
    answer:
      'As consultas presenciais acontecem no Espaço Vincular - Metropolitan, localizado na Av. Deputada Ceci Cunha, 1179, Piso 1, Sala 109, Novo Horizonte, Arapiraca/AL. O atendimento é de segunda a sexta, das 08:00 às 18:00 (sábado e domingo fechado), mediante agendamento pelo WhatsApp (82) 99813-2482.',
  },
  {
    question: 'Como funciona o atendimento online e quem pode fazer?',
    answer:
      'O atendimento online é aberto para pacientes de todo o Brasil e até do exterior. Antes da consulta, realizamos uma triagem minuciosa para confirmar se o seu caso é elegível ao formato online. Depois, seguimos com questionários pré-avaliativos, teleconsulta detalhada, testes guiados por vídeo, plano personalizado por e-mail/WhatsApp e exercícios em casa no seu ritmo. Informações pelo WhatsApp (87) 99133-1111.',
  },
  {
    question: 'O que diferencia a abordagem do Dr. Douglas Leão?',
    answer:
      'São mais de 14 anos de experiência clínica — estudando dor desde 2013 — unindo Osteopatia e Neurociências Modernas aplicadas à dor. O foco é ir além do sintoma físico momentâneo, investigar a causa real e conduzir um tratamento individualizado baseado em evidências, sem sessões genéricas ou retornos desnecessários.',
  },
  {
    question: 'Quais tipos de dores são tratados?',
    answer:
      'O foco principal está em dores da coluna (cervical, torácica, lombar e irradiações), dores musculares e musculoesqueléticas, além de dores crônicas persistentes em pacientes que já tentaram outros tratamentos antes.',
  },
  {
    question: 'Qual WhatsApp devo usar para agendar?',
    answer:
      'Há dois canais dedicados para agilizar seu atendimento: para consulta presencial em Arapiraca, use o (82) 99813-2482; para atendimento online, use o (87) 99133-1111.',
  },
  {
    question: 'Como acompanho conteúdos e orientações do Dr. Douglas?',
    answer:
      'Você pode acompanhar conteúdos educativos sobre coluna, dor crônica, osteopatia e neurociência da dor pelo Instagram oficial @douglasleaofisio.',
  },
];

export interface GoogleReviewItem {
  author: string;
  text: string;
}

export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    author: 'Neyla Bezerra',
    text: 'Moro em outro país e mesmo assim consegui fazer o tratamento com o Dr. Douglas de forma online. Ele identificou com precisão o que eu tinha. Hoje estou sem dores e de volta à minha rotina.',
  },
  {
    author: 'Douglas Julião',
    text: 'Ele não faz massagem, ele vai no ponto da dor e resolve na primeira sessão, e não faz a gente voltar mil vezes.',
  },
  {
    author: 'Jéssica Santos',
    text: 'Excelente profissional! Conseguiu melhorar minhas dores na cervical, no braço e na cabeça. Super indico!',
  },
  {
    author: 'Edouard G.',
    text: 'Dr Douglas é um profissional excelente. Atendimento individualizado e atenção total. Minhas dores foram embora em apenas 3 sessões.',
  },
  {
    author: 'Kelli Dantas',
    text: 'Ótimo profissional, muito atencioso e prestativo.',
  },
  {
    author: 'Ana Carolina',
    text: 'Profissional excelente, resolveu minha dor com poucas sessões!',
  },
];
