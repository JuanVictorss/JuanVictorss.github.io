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
  nav: { label: string; projects: string; wip: string; career: string; contact: string }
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
  wip: {
    title: string
    intro: string
    carousel: { region: string; previous: string; next: string; go: string }
    game: { name: string; summary: string; text: string; tech: string; moon: string; graveyard: string; sunrise: string; morning: string }
    diary: { name: string; summary: string; text: string; tech: string; screen: string }
  }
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
    nav: { label: 'Principal', projects: 'Projetos', wip: 'Desenvolvendo', career: 'Trajetória', contact: 'Contato' },
    otherLang: { label: 'View this site in English', short: 'EN', href: '/en/', lang: 'en' },
    theme: 'Alternar entre tema claro e escuro',
    hero: {
      title: 'Ajudo a manter no\u00a0ar os sistemas de 12 universidades e institutos.',
      lead: 'Sou Juan Victor, desenvolvedor full stack. Trabalho com Java na Esig Software e crio projetos com TypeScript, Node.js e React.',
      status: 'Analisando propostas',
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
    wip: {
      title: 'Desenvolvendo atualmente',
      intro: 'Dois projetos próprios, ainda em construção e sem versão pública.',
      carousel: { region: 'Cenas do jogo Vigília', previous: 'Cena anterior', next: 'Próxima cena', go: 'Ir para a cena' },
      game: {
        name: 'Vigília',
        summary: 'Um jogo 3D de fantasia sombria, entre uma floresta, um castelo e a lua cheia.',
        text: 'Desenvolvo por conta própria, da programação aos cenários. O nome ainda é provisório, e a história fica para o lançamento.',
        tech: 'Unity, C#, Blender',
        moon: 'Cena do jogo à noite: lua cheia atrás do castelo, vista da floresta',
        graveyard: 'Cena do jogo à noite: cemitério com névoa na floresta',
        sunrise: 'Cena do jogo de dia: sol nascendo atrás das árvores',
        morning: 'Cena do jogo de dia: raios de sol entre as copas da floresta',
      },
      diary: {
        name: 'My Diary',
        summary: 'Um aplicativo para anotar refeições, treinos e gastos do dia em um só lugar.',
        text: 'Funciona sem internet e sincroniza quando a conexão volta.',
        tech: 'Rust, Tauri, SQLite, JavaScript',
        screen: 'Tela inicial do aplicativo, com dados de exemplo',
      },
    },
    career: {
      title: 'Trajetória',
      jobs: [
        {
          org: 'Esig Software',
          role: 'Desenvolvedor Java (estágio), remoto',
          period: 'abr. 2025 até hoje',
          points: [
            'Corrijo falhas em produção no SIGAA, SIGRH e SIGAdmin, usados por 12 universidades e institutos.',
            'Resolvo cerca de 20 chamados por mês, da leitura do log à correção no código ou nos dados.',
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
      text: 'Para falar de projetos ou propostas, o e-mail é o caminho mais rápido.',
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
    nav: { label: 'Main', projects: 'Projects', wip: 'In progress', career: 'Career', contact: 'Contact' },
    otherLang: { label: 'Ver este site em português', short: 'PT', href: '/', lang: 'pt-BR' },
    theme: 'Switch between light and dark theme',
    hero: {
      title: 'I help keep the systems of 12 universities and institutes running.',
      lead: 'I’m Juan Victor, a full stack developer in Brazil. I work with Java at Esig Software and build projects with TypeScript, Node.js and React.',
      status: 'Considering proposals',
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
    wip: {
      title: 'Currently building',
      intro: 'Two projects of my own, still under construction and not public yet.',
      carousel: { region: 'Scenes from the game Vigília', previous: 'Previous scene', next: 'Next scene', go: 'Go to scene' },
      game: {
        name: 'Vigília',
        summary: 'A 3D dark fantasy game set between a forest, a castle and a full moon.',
        text: 'I’m making it on my own, from the code to the scenery. The name is a working title, and the story stays secret until release.',
        tech: 'Unity, C#, Blender',
        moon: 'Game scene at night: full moon behind the castle, seen from the forest',
        graveyard: 'Game scene at night: misty graveyard in the forest',
        sunrise: 'Game scene by day: sun rising behind the trees',
        morning: 'Game scene by day: sunbeams through the forest canopy',
      },
      diary: {
        name: 'My Diary',
        summary: 'An app to log the day’s meals, workouts and spending in one place.',
        text: 'It works offline and syncs when the connection is back.',
        tech: 'Rust, Tauri, SQLite, JavaScript',
        screen: 'App home screen in Portuguese, with sample data',
      },
    },
    career: {
      title: 'Career',
      jobs: [
        {
          org: 'Esig Software',
          role: 'Java developer (internship), remote',
          period: 'Apr 2025 to present',
          points: [
            'I fix production failures in SIGAA, SIGRH and SIGAdmin, academic and administrative systems used by 12 Brazilian universities and institutes.',
            'I resolve about 20 tickets a month, from reading the log to fixing the code or the data.',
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
      text: 'To talk about projects or proposals, email is the fastest way to reach me.',
      copy: 'Copy email',
      copied: 'Email copied',
      failed: 'Could not copy. Select the address above.',
    },
    footer: { made: 'Built with Next.js, React, TypeScript and CSS.', source: 'See the code' },
  },
}
