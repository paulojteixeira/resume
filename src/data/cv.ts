// Todo o conteúdo do site fica aqui. Edite este arquivo para atualizar o currículo.

export const profile = {
  name: 'Paulo Teixeira',
  role: 'desenvolvedor full stack sênior · 10+ anos',
  summary:
    'Aplicações web, mobile e integrações com Java/Spring Boot, Angular, React, Node.js/NestJS, Python e .NET. IA aplicada com LLMs, RAG e AIOps.',
  email: 'paulojosafa@hotmail.com',
  // WhatsApp: número com DDI e DDD, só dígitos; a mensagem já vem escrita na conversa.
  whatsapp: '5591985702936',
  whatsappDisplay: '(91) 98570-2936',
  whatsappMessage:
    'Fala Paulo! Vi seu site e gostei muito, quero conversar mais com você para te mostrar um sistema que você vai gostar de trabalhar',
  linkedin: 'https://linkedin.com/in/paulojbteixeira',
  // Preencha com o link do seu GitHub para os botões aparecerem.
  github: '',
  cvPdf: '/cv/Curriculo_Paulo_Teixeira.pdf',
};

export const stats = [
  { label: 'Experiência', value: '10+ anos' },
  { label: 'Mentorados', value: '40+' },
  { label: 'Cobertura de testes', value: '90%' },
  { label: 'Inglês', value: 'C1' },
];

export const clients = ['Banco do Brasil', 'Vale', 'NextEra Energy', 'Vivo', 'Unimed', 'CESAN', 'Ambev', 'Nestlé', 'Heineken'];

export const about = [
  'Desenvolvedor Full Stack com mais de 10 anos de experiência em aplicações web, mobile e integrações, com passagens por bancos, energia, saúde, varejo e saneamento.',
  'Conduzo projetos de ponta a ponta e reuniões com clientes, faço mentorias, 1:1 e code review. Hoje aplico IA no dia a dia de engenharia: LLMs com RAG para sugerir correções, AIOps para triagem de incidentes e revisão automatizada de código.',
  'Também sou sócio da Teixeira Solutions Hub, software house onde construo produtos próprios: sistema de crédito, venda de ingressos com NFC-e, nota fiscal avulsa e um marketplace 3D.',
];

export const stack: { title: string; items: string[]; dark?: boolean }[] = [
  { title: 'Back-end', items: ['Java 6/8/11', 'Spring Boot', 'Spring Batch', 'C#/.NET', 'Node.js', 'NestJS', 'Python', 'Django', 'FastAPI', 'PHP/Laravel'] },
  { title: 'Front-end e mobile', items: ['Angular', 'React', 'Next.js', 'TypeScript', 'Redux', 'Zustand', 'React Query', 'SSR/SSG', 'React Native', 'Electron'] },
  { title: 'UI e Design System', items: ['Storybook', 'Ant Design', 'Material UI', 'Chakra UI', 'Tailwind CSS', 'WCAG', 'Regressão visual', 'Turborepo', 'NPM libs'] },
  { title: 'Integração e dados', items: ['REST', 'GraphQL', 'WebSockets', 'BFF', 'Kafka', 'RabbitMQ', 'SAP', 'PostgreSQL', 'Oracle', 'SQL Server', 'MongoDB', 'Redis'] },
  { title: 'Cloud, qualidade e observabilidade', items: ['AWS', 'Azure', 'GCP', 'Docker', 'GitHub Actions', 'Jenkins', 'Playwright', 'Cypress', 'Jest', 'JUnit', 'SonarQube', 'Datadog', 'Grafana'] },
  { title: 'IA aplicada', items: ['LLMs + RAG', 'Prompt gateway', 'Fine-tuning', 'AIOps', 'Claude Code', 'CodeRabbit'], dark: true },
];

export type Job = { period: string; company: string; title: string; bullets: string[]; tags: string[] };

export const jobs: Job[] = [
  {
    period: 'jul/2026 — nov/2026', company: 'Retail Tech · alocado na Eu Reciclo', title: 'Desenvolvedor Full Stack Sênior',
    bullets: [
      'AIOps para triagem de problemas do monitoramento, com subtarefas no Jira após aprovação.',
      'LLMs com RAG sugerindo correções, sempre com aprovação humana.',
      '−70% no tempo de criação e revisão de código; +81% de entregas sem retorno de bugs.',
      '90% de cobertura com testes unitários e e2e; mentoria de 20 pessoas.',
    ],
    tags: ['Azure', 'Angular', 'RAG', 'AIOps', 'Playwright', 'CodeRabbit'],
  },
  {
    period: 'abr/2024 — atual', company: 'Teixeira Solutions Hub', title: 'Sócio-proprietário e Desenvolvedor Full Stack',
    bullets: [
      'Produtos próprios em construção: sistema de crédito, ingressos com NFC-e via SEFAZ, nota fiscal avulsa e marketplace 3D.',
      'Modelos de oferta por locação (hospedado pela empresa) ou compra (no cliente, com sustentação mensal).',
    ],
    tags: ['React', 'TypeScript', 'GCP', 'Telemetria'],
  },
  {
    period: 'jun/2025 — jun/2026', company: 'Getinfo · alocado na CESAN', title: 'Desenvolvedor Full Stack Sênior',
    bullets: [
      'Consultas de clientes, faturas e parcelamentos 27% mais rápidas (12,37 s → 9 s).',
      'Integrações REST com observabilidade no Datadog e métricas RUM/APM guiando decisões de UX.',
    ],
    tags: ['Java', 'Spring Boot', 'RabbitMQ', 'Angular', 'Datadog'],
  },
  {
    period: 'mar/2025 — jun/2025', company: 'Global System · alocado na Vivo', title: 'Desenvolvedor Front-end Sênior',
    bullets: [
      'Liderança na migração de front-end legado para React e TypeScript, mantendo APIs .NET/C#.',
      'Apps desktop (Electron) e mobile (React Native) com Design System; entrega e reuniões conduzidas de forma autônoma.',
    ],
    tags: ['React', 'TypeScript', 'Chakra UI', 'Electron', 'React Native'],
  },
  {
    period: 'out/2024 — fev/2025', company: 'Tecla T · alocado na Unimed', title: 'Desenvolvedor Full Stack',
    bullets: [
      'Plataforma de validação de solicitações do plano de saúde: consultas, cirurgias e encaminhamentos.',
      'Unificação de prontuários, otimização de consultas, dashboards no Grafana e DevOps no Jenkins.',
    ],
    tags: ['Java', 'SQL Server', 'React', 'Grafana', 'Jenkins'],
  },
  {
    period: 'mai/2023 — out/2024', company: 'Flag · Nestlé e Heineken', title: 'Desenvolvedor Full Stack',
    bullets: [
      'Apps web e mobile para equipes de campo em milhares de pontos de venda.',
      'Design System com Storybook e regressão visual; análise de gôndolas por foto com IA; −30% no tempo de sincronização.',
    ],
    tags: ['React', 'Next.js', 'NestJS', 'React Native', 'Storybook'],
  },
  {
    period: 'fev/2023 — mai/2023', company: 'Mouts · Ambev e Nestlé', title: 'Desenvolvedor Full Stack',
    bullets: [
      'Ambev: gestão de produtos e demanda com interface Angular no estilo planilha, enviando direto às filiais.',
      'Nestlé: formulários de pesquisa de gôndolas em PDVs, gestão de colaboradores e parceiros, relatórios e planogramas.',
    ],
    tags: ['Angular', 'React', 'NestJS', 'Azure'],
  },
  {
    period: 'nov/2022 — fev/2023 · PJ', company: 'Brivia · alocado no Banco do Brasil', title: 'Desenvolvedor Full Stack',
    bullets: ['Aplicação de cashback e Design System; endpoints de empréstimo e faturas 20% mais rápidos.'],
    tags: ['Java', 'Spring Boot', 'Angular', 'Kafka', 'Datadog'],
  },
  {
    period: 'jun/2022 — fev/2023', company: 'TCS · cliente NextEra Energy', title: 'Desenvolvedor Front-end',
    bullets: ['Equipe internacional, BFF em .NET (C#): sistema de comercialização de energia com precipitação, cotações e mapas de calor.'],
    tags: ['Angular', '.NET', 'C#'],
  },
  {
    period: 'jun/2022 — out/2022 · PJ', company: 'Brintell', title: 'Desenvolvedor Full Stack',
    bullets: ['Projeto Cultive (React Native com geolocalização) e Inovatório Brasil Startups; mentoria de 15 pessoas.'],
    tags: ['React Native', 'NestJS', 'RabbitMQ', 'MongoDB'],
  },
  {
    period: 'out/2021 — fev/2023', company: 'Wipro · alocado na Vale', title: 'Desenvolvedor',
    bullets: ['Sistema legado Java 6 entre SAP e sistemas internos; exportações como serviços assíncronos e otimização de consultas.'],
    tags: ['Java 6', 'Oracle', 'SQL Server', 'SAP'],
  },
  {
    period: 'nov/2020 — abr/2022', company: 'G4F · alocado no Banco do Brasil', title: 'Desenvolvedor Full Stack',
    bullets: ['Gestão de pessoas e terceiros, automação de saldos das filiais e sistema de segurança para agências; −20% no tempo de consultas.'],
    tags: ['Angular', 'Spring Boot', 'Kafka', 'Redis'],
  },
  {
    period: 'jun/2019 — out/2020', company: 'MPC ENEX', title: 'Desenvolvedor Full Stack',
    bullets: ['Automações Python para mapas de precipitação (ECMWF, NOAA, NASA), previsão de ativos de energia, web scraping e apps web/mobile.'],
    tags: ['Python', 'React', 'React Native', 'AWS'],
  },
  {
    period: 'fev/2016 — abr/2019', company: 'SEMAS', title: 'Desenvolvedor Full Stack',
    bullets: ['Sistema de denúncias ambientais e automação de cálculos e relatórios de repasses.'],
    tags: ['Laravel', 'Spring Boot', 'Angular', 'Oracle'],
  },
];

export type Project = {
  slug: string; name: string; url: string; host: string; category: string;
  description: string; image?: string; tint: string;
  facts: { label: string; value: string }[]; tags: string[];
};

export const projects: Project[] = [
  {
    slug: 'cesan', name: 'CESAN · Área pública', url: 'https://servicos.cesan.com.br/area-publica', host: 'servicos.cesan.com.br/area-publica',
    category: 'Saneamento', tint: '#E7ECF5',
    image: '/projects/cesan.jpg',
    description: 'Portal de serviços ao cliente da companhia de saneamento do Espírito Santo: consulta de faturas, pendências e parcelamentos.',
    facts: [
      { label: 'Via', value: 'Getinfo · jun/2025 — jun/2026' },
      { label: 'Impacto', value: 'Consultas 27% mais rápidas (12,37 s → 9 s); UX guiada por RUM/APM' },
    ],
    tags: ['Java', 'Spring Boot', 'Angular', 'RabbitMQ', 'Datadog'],
  },
  {
    slug: 'matrika', name: 'Matrika Comidas', url: 'https://matrikacomidas.com.br/', host: 'matrikacomidas.com.br',
    category: 'Alimentação', tint: '#F3EBE3', image: '/projects/matrika.jpg',
    description: 'E-commerce de comidas especiais sem glúten, leite, lactose e alergênicos, para celíacos, APLV e intolerantes: cardápio por categorias, compra rápida e vendas corporativas.',
    facts: [{ label: 'Papel', value: '[SEU PAPEL]' }, { label: 'Ano', value: '[ANO]' }],
    tags: ['[STACK]'],
  },
  {
    slug: 'esoterika-shop', name: 'Esoterika Shop', url: 'https://esoterika.shop/', host: 'esoterika.shop',
    category: 'Marketplace', tint: '#ECE7F4', image: '/projects/esoterika-shop.jpg',
    description: 'Marketplace multilojista de produtos e serviços esotéricos: catálogo por categorias, diretório de lojas e terapeutas, blog e app.',
    facts: [{ label: 'Papel', value: '[SEU PAPEL]' }, { label: 'Ano', value: '[ANO]' }],
    tags: ['[STACK]'],
  },
  {
    slug: 'grupo-esoterika', name: 'Grupo Esoterika', url: 'https://grupoesoterika.com.br/', host: 'grupoesoterika.com.br',
    category: 'Portal', tint: '#E4EEEA', image: '/projects/grupo-esoterika.jpg',
    description: 'Portal que reúne o ecossistema do grupo: marketplace, cursos, editora, podcast, revista, blog e newsletter.',
    facts: [{ label: 'Papel', value: '[SEU PAPEL]' }, { label: 'Ano', value: '[ANO]' }],
    tags: ['[STACK]'],
  },
];

export const internalProjects = [
  { meta: 'Eu Reciclo · 2026', title: 'AIOps e correções com RAG', text: 'Triagem de incidentes e sugestão de correções com aprovação humana; +81% de entregas sem bugs.' },
  { meta: 'Vivo · 2025', title: 'Migração para React', text: 'Front-end legado migrado para React e TypeScript, com apps Electron e React Native.' },
  { meta: 'Unimed · 2024—2025', title: 'Validação de solicitações', text: 'Liberação de consultas, cirurgias e encaminhamentos, com prontuários unificados.' },
  { meta: 'Nestlé e Heineken · 2023—2024', title: 'Apps de campo e Design System', text: 'Milhares de PDVs, análise de gôndolas por foto com IA e Storybook com regressão visual.' },
  { meta: 'Ambev · 2023', title: 'Gestão de demanda estilo planilha', text: 'Interface Angular semelhante ao Excel para gerenciar produtos e enviá-los às filiais.' },
  { meta: 'Banco do Brasil · 2020—2023', title: 'Cashback, pessoas e segurança', text: 'Aplicação de cashback e Design System, gestão de terceiros e sistema de segurança de agências.' },
  { meta: 'Vale · 2021—2023', title: 'Integração SAP em Java 6', text: 'Lotes, cargas e matérias-primas, com exportações assíncronas e consultas otimizadas.' },
  { meta: 'NextEra Energy · 2022—2023', title: 'Comercialização de energia', text: 'Precipitação, cotações e mapas de calor com IA, em equipe internacional.' },
  { meta: 'Brintell · 2022', title: 'Cultive e Inovatório', text: 'App de geolocalização para o agro e atuação no Inovatório Brasil Startups.', link: 'https://inovatorio.org' },
];

export const education = [
  { meta: 'Graduação · jun/2018', title: 'Análise e Desenvolvimento de Sistemas', sub: 'Faculdade Faci DeVry' },
  { meta: 'Curso', title: 'Web Design Premium', sub: 'SENAC' },
  { meta: 'Idiomas', title: 'Inglês C1 Advanced', sub: 'Certificado EF SET · Português nativo' },
];

export const closing = 'Mande uma mensagem e vamos elevar o nível da sua aplicação.';
