import type { Category, Lang } from './projects'

export const site = {
  url: 'https://juanvictorss.github.io',
  name: 'Juan Victor Souza da Silva',
  email: 'juanvictorss.cv@gmail.com',
  github: 'https://github.com/JuanVictorss',
  linkedin: 'https://www.linkedin.com/in/juanvictor-ss/',
  source: 'https://github.com/JuanVictorss/JuanVictorss.github.io',
}

interface Job {
  org: string
  role: string
  period: string
  points: string[]
  tech?: string
}

export interface Content {
  meta: { title: string; description: string }
  skip: string
  nav: { label: string; projects: string; career: string; contact: string }
  otherLang: { label: string; short: string; href: string; lang: string }
  theme: string
  hero: { title: string; lead: string; status: string; cta: string; photo: string; }
  projects: {
    title: string
    intro: string
    filterLabel: string
    searchLabel: string
    all: string
    categories: Record<Category, string>
    indexTitle: string
    indexText: string
    demo: string
    gif: string
    details: string
    flow: string
    stack: string
    shot: string
    count: (n: number) => string
    empty: string
    reset: string
  }
  stage: { close: string; newTab: string; loading: string }
  career: { title: string; jobs: Job[]; educationTitle: string; education: Job[] }
  skills: { title: string; work: string; workItems: string; own: string; ownItems: string }
  contact: { title: string; text: string; copy: string; copied: string; failed: string }
  footer: { made: string; source: string }
}

export const content: Record<Lang, Content> = {
  pt: {
    meta: {
      title: 'Juan Victor | Desenvolvedor full stack Java e TypeScript',
      description:
        'Desenvolvedor full stack em Caetés, PE. Java, TypeScript, Node.js e React. 13 projetos para testar direto no navegador.',
    },
    skip: 'Pular para o conteúdo',
    nav: { label: 'Principal', projects: 'Projetos', career: 'Trajetória', contact: 'Contato' },
    otherLang: { label: 'View this site in English', short: 'EN', href: '/en/', lang: 'en' },
    theme: 'Alternar entre tema claro e escuro',
    hero: {
      title: 'Ajudo a manter no\u00a0ar os sistemas de 12 universidades e institutos.',
      lead: 'Sou Juan Victor, desenvolvedor full stack. Trabalho com Java na Esig Software e crio projetos com TypeScript, Node.js e React.',
      status: 'Disponível para vagas 100% remotas',
      cta: 'Ver projetos',
      photo: 'Retrato de Juan Victor',
    },
    projects: {
      title: 'Projetos para testar agora',
      intro: 'As 13 demos rodam no navegador, com dados de demonstração. Não precisa instalar nem criar conta.',
      filterLabel: 'Filtrar por tipo',
      searchLabel: 'Buscar por nome ou tecnologia',
      all: 'Todos',
      categories: { fullstack: 'Full stack', api: 'APIs e web', cs: 'Algoritmos', games: 'Jogos' },
      indexTitle: 'Todos os projetos',
      indexText: 'Filtre por tipo ou busque uma tecnologia.',
      demo: 'Testar demo ao vivo',
      gif: 'Ver GIF da Unity',
      details: 'Como funciona',
      flow: 'Caminho',
      stack: 'Tecnologias',
      shot: 'Tela do projeto',
      count: (n) => (n === 1 ? '1 projeto' : `${n} projetos`),
      empty: 'Nenhum projeto com esse filtro. Tente outra tecnologia, como Java ou React.',
      reset: 'Limpar filtros',
    },
    stage: { close: 'Fechar', newTab: 'Abrir em nova aba', loading: 'Carregando a demo…' },
    career: {
      title: 'Trajetória',
      jobs: [
        {
          org: 'Esig Software',
          role: 'Desenvolvedor Java (estágio), remoto',
          period: 'abr. 2025 até hoje',
          points: [
            'Corrijo falhas em produção no SIGAA, SIGRH e SIGAdmin, usados por 12 universidades e institutos.',
            'Resolvo mais de 15 chamados por mês, da leitura do log à correção no código ou nos dados.',
          ],
          tech: 'Java, JSF, Hibernate, JBoss, PostgreSQL',
        },
        {
          org: 'Compass UOL',
          role: 'Programador trainee, remoto',
          period: 'ago. a dez. 2024',
          points: ['Investiguei falhas em microsserviços do aplicativo Vivo.'],
          tech: 'TypeScript, Node.js',
        },
        {
          org: 'Compass UOL',
          role: 'Estágio em desenvolvimento full stack, remoto',
          period: 'fev. a jul. 2024',
          points: ['Construí aplicações React e APIs com autenticação no programa de formação.'],
          tech: 'React, Redux, Express, MongoDB, AWS',
        },
      ],
      educationTitle: 'Formação e certificação',
      education: [
        {
          org: 'AWS Certified Cloud Practitioner',
          role: 'Amazon Web Services',
          period: '2024',
          points: [],
        },
        {
          org: 'Análise e Desenvolvimento de Sistemas',
          role: 'IFPE, campus Garanhuns',
          period: 'desde 2023',
          points: ['Disciplinas concluídas. Falta apenas o TCC.'],
        },
      ],
    },
    skills: {
      title: 'Tecnologias',
      work: 'Uso ou já usei no trabalho',
      workItems: 'Java, JSF, Hibernate, JBoss, PostgreSQL, TypeScript, Node.js, Express, React, Redux',
      own: 'Uso em projetos próprios',
      ownItems: 'Next.js, Spring Boot, PrimeFaces, Prisma, MySQL, MongoDB, Docker, GitHub Actions, MQTT, C, C#',
    },
    contact: {
      title: 'Vamos conversar',
      text: 'Procuro uma vaga remota de desenvolvimento. O e-mail é o caminho mais rápido.',
      copy: 'Copiar e-mail',
      copied: 'E-mail copiado',
      failed: 'Não foi possível copiar. Selecione o endereço acima.',
    },
    footer: { made: 'Site feito com Next.js, React, TypeScript e CSS.', source: 'Ver o código' },
  },
  en: {
    meta: {
      title: 'Juan Victor | Full stack developer, Java and TypeScript',
      description:
        'Full stack developer in Brazil. Java, TypeScript, Node.js and React. 13 projects you can try right in the browser.',
    },
    skip: 'Skip to content',
    nav: { label: 'Main', projects: 'Projects', career: 'Career', contact: 'Contact' },
    otherLang: { label: 'Ver este site em português', short: 'PT', href: '/', lang: 'pt-BR' },
    theme: 'Switch between light and dark theme',
    hero: {
      title: 'I help keep the systems of 12 universities and institutes running.',
      lead: 'I’m Juan Victor, a full stack developer in Brazil. I work with Java at Esig Software and build projects with TypeScript, Node.js and React.',
      status: 'Available for fully remote roles',
      cta: 'See projects',
      photo: 'Portrait of Juan Victor',
    },
    projects: {
      title: 'Projects you can try now',
      intro: 'All 13 demos run in the browser with sample data. Nothing to install, no account needed. Most of them are in Portuguese.',
      filterLabel: 'Filter by type',
      searchLabel: 'Search by name or technology',
      all: 'All',
      categories: { fullstack: 'Full stack', api: 'APIs and web', cs: 'Algorithms', games: 'Games' },
      indexTitle: 'All projects',
      indexText: 'Filter by type or search for a technology.',
      demo: 'Try live demo',
      gif: 'See Unity GIF',
      details: 'How it works',
      flow: 'Path',
      stack: 'Technologies',
      shot: 'Project screen',
      count: (n) => (n === 1 ? '1 project' : `${n} projects`),
      empty: 'No projects match this filter. Try another technology, such as Java or React.',
      reset: 'Clear filters',
    },
    stage: { close: 'Close', newTab: 'Open in new tab', loading: 'Loading the demo…' },
    career: {
      title: 'Career',
      jobs: [
        {
          org: 'Esig Software',
          role: 'Java developer (internship), remote',
          period: 'Apr 2025 to present',
          points: [
            'I fix production failures in SIGAA, SIGRH and SIGAdmin, academic and administrative systems used by 12 Brazilian universities and institutes.',
            'I resolve more than 15 tickets a month, from reading the log to fixing the code or the data.',
          ],
          tech: 'Java, JSF, Hibernate, JBoss, PostgreSQL',
        },
        {
          org: 'Compass UOL',
          role: 'Trainee programmer, remote',
          period: 'Aug to Dec 2024',
          points: ['I investigated failures in the microservices behind the app of Vivo, a Brazilian telecom.'],
          tech: 'TypeScript, Node.js',
        },
        {
          org: 'Compass UOL',
          role: 'Full stack development intern, remote',
          period: 'Feb to Jul 2024',
          points: ['I built React applications and authenticated APIs in the training program.'],
          tech: 'React, Redux, Express, MongoDB, AWS',
        },
      ],
      educationTitle: 'Education and certification',
      education: [
        {
          org: 'AWS Certified Cloud Practitioner',
          role: 'Amazon Web Services',
          period: '2024',
          points: [],
        },
        {
          org: 'Systems Analysis and Development',
          role: 'Technology degree, IFPE, Garanhuns campus',
          period: 'since 2023',
          points: ['All courses completed. Only the final paper remains.'],
        },
      ],
    },
    skills: {
      title: 'Technologies',
      work: 'Used at work',
      workItems: 'Java, JSF, Hibernate, JBoss, PostgreSQL, TypeScript, Node.js, Express, React, Redux',
      own: 'Used in my own projects',
      ownItems: 'Next.js, Spring Boot, PrimeFaces, Prisma, MySQL, MongoDB, Docker, GitHub Actions, MQTT, C, C#',
    },
    contact: {
      title: 'Let’s talk',
      text: 'I’m looking for a remote development role. Email is the fastest way to reach me.',
      copy: 'Copy email',
      copied: 'Email copied',
      failed: 'Could not copy. Select the address above.',
    },
    footer: { made: 'Built with Next.js, React, TypeScript and CSS.', source: 'See the code' },
  },
}
