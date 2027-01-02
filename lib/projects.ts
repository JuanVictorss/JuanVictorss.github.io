export type Lang = 'pt' | 'en'
type Text = Record<Lang, string>

export type Category = 'fullstack' | 'api' | 'cs' | 'games'

export interface Project {
  id: string
  /** Ano em que o projeto foi feito. */
  year: number
  name: Text
  /** Aparece na vitrine antes da lista completa. */
  featured: boolean
  category: Category
  /** Tecnologias mostradas e pesquisáveis. */
  stack: string[]
  summary: Text
  /** Caminho dos dados ou da entrega, na ordem em que acontece. */
  flow: Text[]
  details: Text
  demo: string
  repos: { label: Text; url: string }[]
  gif?: string
}

const gh = (repo: string) => `https://github.com/JuanVictorss/${repo}`
const pages = (repo: string) => `https://juanvictorss.github.io/${repo}/`
const same = (value: string): Text => ({ pt: value, en: value })
const code: Text = { pt: 'Código no GitHub', en: 'Code on GitHub' }

export const projects: Project[] = [
  {
    id: 'pet',
    year: 2026,
    name: same('Pet Manager'),
    featured: true,
    category: 'fullstack',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Auth.js', 'Prisma', 'PostgreSQL'],
    summary: {
      pt: 'Cadastro de pets em que nada se perde: excluir só desativa, e cada ação fica registrada.',
      en: 'A pet registry where nothing gets lost: deleting only deactivates, and every action is logged.',
    },
    flow: [same('Server Action'), { pt: 'Sessão e dono', en: 'Session and owner' }, same('Soft delete'), same('AuditLog')],
    details: {
      pt: 'Cada Server Action confere a sessão e o dono do registro antes de gravar. As consultas escolhem os campos um a um, então o hash da senha nunca chega à tela.',
      en: 'Each Server Action checks the session and the record owner before writing. Queries pick fields one by one, so the password hash never reaches the screen.',
    },
    demo: pages('desafio-jr'),
    repos: [{ label: code, url: gh('desafio-jr') }],
  },
  {
    id: 'api',
    year: 2025,
    name: { pt: 'API de Jogos', en: 'Games API' },
    featured: true,
    category: 'api',
    stack: ['Node.js', 'Express', 'Jest', 'Docker', 'GitHub Actions', 'Ansible'],
    summary: {
      pt: 'API REST que só vira imagem Docker depois de passar no lint e nos testes.',
      en: 'A REST API that only becomes a Docker image after passing lint and tests.',
    },
    flow: [same('Lint'), { pt: 'Testes', en: 'Tests' }, same('Docker Hub'), same('Ansible')],
    details: {
      pt: 'Os testes com Jest e Supertest cobrem 100% das linhas, e o projeto exige no mínimo 90%. Um playbook Ansible prepara o servidor.',
      en: 'Jest and Supertest cover 100% of lines, and the project requires at least 90%. An Ansible playbook prepares the server.',
    },
    demo: pages('api-jogos'),
    repos: [{ label: code, url: gh('api-jogos') }],
  },
  {
    id: 'elden',
    year: 2024,
    name: same('Elden Ring Compendium'),
    featured: true,
    category: 'api',
    stack: ['React', 'Vite', 'React Router', 'Axios', 'Styled Components'],
    summary: {
      pt: 'Enciclopédia do jogo com um mapa que mostra onde encontrar itens, chefes e feitiços.',
      en: 'A game encyclopedia with a map showing where to find items, bosses and spells.',
    },
    flow: [{ pt: 'API pública', en: 'Public API' }, { pt: 'Páginas sob demanda', en: 'Pages on demand' }, { pt: 'Cache da sessão', en: 'Session cache' }, { pt: 'Mapa', en: 'Map' }],
    details: {
      pt: 'São 15 coleções com busca e filtros. O que já foi carregado fica em cache na sessão, para não repetir pedidos à API.',
      en: '15 collections with search and filters. Anything already loaded is cached for the session, so the API is not asked twice.',
    },
    demo: `${pages('Elden-Ring')}mapa`,
    repos: [{ label: code, url: gh('Elden-Ring') }],
  },
  {
    id: 'agua',
    year: 2025,
    name: { pt: 'Fluxo de Água', en: 'Water Flow' },
    featured: true,
    category: 'fullstack',
    stack: ['React', 'Node.js', 'MQTT', 'Socket.IO', 'SQLite', 'C', 'ESP32'],
    summary: {
      pt: 'Mede o consumo de água em tempo real, do sensor na torneira ao gráfico na tela.',
      en: 'Measures water use in real time, from the sensor on the tap to the chart on screen.',
    },
    flow: [same('ESP32'), same('MQTT'), same('Node.js'), same('Socket.IO'), same('React')],
    details: {
      pt: 'São três repositórios: firmware, servidor e painel. Sem o sensor por perto, um ESP32 simulado no navegador permite abrir o registro e mudar a vazão.',
      en: 'Three repositories: firmware, server and dashboard. With no sensor around, an ESP32 simulated in the browser lets you open the valve and change the flow.',
    },
    demo: 'https://fluxo-de-agua-frontend.vercel.app/',
    repos: [
      { label: { pt: 'Código do painel', en: 'Dashboard code' }, url: gh('Fluxo-de-agua-Frontend') },
      { label: { pt: 'Servidor', en: 'Server' }, url: gh('Fluxo-de-agua-Backend') },
      { label: same('Firmware'), url: gh('Fluxo-de-agua-ESP32-Firmware') },
    ],
  },
  {
    id: 'hash',
    year: 2024,
    name: { pt: 'Tabela Hash do zero', en: 'Hash table from scratch' },
    featured: false,
    category: 'cs',
    stack: ['Java', 'JUnit 5', 'Maven'],
    summary: {
      pt: 'Insira chaves e veja as colisões acontecerem em cada bucket.',
      en: 'Insert keys and watch collisions happen in each bucket.',
    },
    flow: [{ pt: 'Hash polinomial', en: 'Polynomial hash' }, { pt: 'Encadeamento', en: 'Chaining' }, { pt: 'Rehash com primos', en: 'Prime rehash' }],
    details: {
      pt: 'Minha implementação em Java, comparada com o HashMap da própria linguagem em um teste de desempenho.',
      en: 'My own Java implementation, compared with the language’s HashMap in a benchmark.',
    },
    demo: pages('ProjetoHash'),
    repos: [{ label: code, url: gh('ProjetoHash') }],
  },
  {
    id: 'ordenacao',
    year: 2024,
    name: { pt: 'Algoritmos de ordenação', en: 'Sorting algorithms' },
    featured: false,
    category: 'cs',
    stack: ['Java', 'JUnit 5', 'Maven'],
    summary: {
      pt: 'Bubble, Quick e Merge Sort animados passo a passo, com contagem de comparações.',
      en: 'Bubble, Quick and Merge Sort animated step by step, counting comparisons.',
    },
    flow: [{ pt: 'Mesmo vetor', en: 'Same array' }, { pt: 'Três algoritmos', en: 'Three algorithms' }, { pt: 'Tempo e trocas', en: 'Time and swaps' }],
    details: {
      pt: 'Em Java, mede tempo, comparações e trocas em vetores de 50 mil a 200 mil elementos.',
      en: 'In Java, it measures time, comparisons and swaps on arrays of 50,000 to 200,000 elements.',
    },
    demo: pages('Algoritmo-de-ordenaco'),
    repos: [{ label: code, url: gh('Algoritmo-de-ordenaco') }],
  },
  {
    id: 'tarefas',
    year: 2025,
    name: { pt: 'Gerenciador de Tarefas', en: 'Task Manager' },
    featured: false,
    category: 'fullstack',
    stack: ['Java', 'Spring Boot', 'JSF', 'PrimeFaces', 'Hibernate', 'PostgreSQL'],
    summary: {
      pt: 'Tarefas com prazo, prioridade e responsável, em JSF e PrimeFaces.',
      en: 'Tasks with deadline, priority and owner, built with JSF and PrimeFaces.',
    },
    flow: [same('PrimeFaces'), same('Managed Bean'), same('JPA / Hibernate'), same('PostgreSQL')],
    details: {
      pt: 'Usa JSF e Hibernate, que também fazem parte do meu trabalho na Esig. A demo recria a tela em JavaScript, porque o servidor Java não roda no navegador.',
      en: 'Uses JSF and Hibernate, which are also part of my work at Esig. The demo recreates the screen in JavaScript, since the Java server cannot run in a browser.',
    },
    demo: pages('GerenciadorTarefasJSF'),
    repos: [{ label: code, url: gh('GerenciadorTarefasJSF') }],
  },
  {
    id: 'idrive',
    year: 2024,
    name: same('IDrive'),
    featured: false,
    category: 'fullstack',
    stack: ['Node.js', 'Express', 'SQLite', 'JWT', 'JavaScript'],
    summary: {
      pt: 'Concessionária digital com filtros combinados, anúncios e reservas.',
      en: 'A digital car dealership with combined filters, listings and reservations.',
    },
    flow: [{ pt: 'Catálogo', en: 'Catalog' }, same('API REST'), same('JWT'), same('SQLite')],
    details: {
      pt: 'Uma única rota atende todos os filtros. Anunciar e reservar exigem login.',
      en: 'A single route serves every filter. Listing and reserving require login.',
    },
    demo: pages('IDrive-com-backend'),
    repos: [{ label: code, url: gh('IDrive-com-backend') }],
  },
  {
    id: 'myride',
    year: 2024,
    name: same('MyRide'),
    featured: false,
    category: 'fullstack',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MySQL', 'Docker'],
    summary: {
      pt: 'Calcula o preço de corridas por categoria e cadastra motoristas.',
      en: 'Calculates ride fares by category and signs up drivers.',
    },
    flow: [same('React'), same('Express'), same('MySQL'), same('Docker Compose')],
    details: {
      pt: 'Desafio da Compass UOL. O Docker Compose sobe a API e o banco já preparado.',
      en: 'A Compass UOL challenge. Docker Compose starts the API and a ready-to-use database.',
    },
    demo: pages('Desafio-3-Compass-Front'),
    repos: [
      { label: { pt: 'Código do site', en: 'Website code' }, url: gh('Desafio-3-Compass-Front') },
      { label: { pt: 'Servidor', en: 'Server' }, url: gh('Desafio-3-Compass-Back') },
    ],
  },
  {
    id: 'social',
    year: 2024,
    name: same('Universo Online'),
    featured: false,
    category: 'fullstack',
    stack: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    summary: {
      pt: 'Rede social com publicações, curtidas e comentários.',
      en: 'A social network with posts, likes and comments.',
    },
    flow: [same('React'), same('JWT'), same('Express'), same('MongoDB')],
    details: {
      pt: 'Só quem publicou pode editar ou excluir. Na demo, entre com um clique.',
      en: 'Only the author can edit or delete a post. In the demo, sign in with one click.',
    },
    demo: pages('Social-Network'),
    repos: [{ label: code, url: gh('Social-Network') }],
  },
  {
    id: 'portal',
    year: 2024,
    name: same('Portal Compass'),
    featured: false,
    category: 'api',
    stack: ['JavaScript', 'HTML', 'CSS', 'Open-Meteo'],
    summary: {
      pt: 'Login com sessão que expira na tela e clima em tempo real.',
      en: 'A login whose session counts down on screen, with live weather.',
    },
    flow: [same('Login'), { pt: 'Rota protegida', en: 'Protected route' }, { pt: 'Sessão', en: 'Session' }, { pt: 'Clima', en: 'Weather' }],
    details: {
      pt: 'Primeiro desafio da bolsa na Compass UOL, sem framework e sem chave de API exposta.',
      en: 'First challenge of the Compass UOL scholarship, with no framework and no exposed API key.',
    },
    demo: pages('Desafio-1-Compass'),
    repos: [{ label: code, url: gh('Desafio-1-Compass') }],
  },
  {
    id: 'mage',
    year: 2023,
    name: same('Mage 2D'),
    featured: false,
    category: 'games',
    stack: ['C#', 'Unity', 'JavaScript', 'Canvas'],
    summary: {
      pt: 'Um mago contra ondas de esqueletos.',
      en: 'A mage against waves of skeletons.',
    },
    flow: [{ pt: 'Scripts C# da Unity', en: 'Unity C# scripts' }, { pt: 'Recriação em Canvas', en: 'Canvas remake' }],
    details: {
      pt: 'O original foi feito na Unity, e o GIF mostra essa versão. As cenas não foram guardadas, então a demo é uma recriação das mecânicas em Canvas.',
      en: 'The original was made in Unity, and the GIF shows that version. The scenes were not kept, so the demo is a Canvas remake of the mechanics.',
    },
    demo: pages('Game2D'),
    repos: [{ label: code, url: gh('Game2D') }],
    gif: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbngyMHM4YTlvc2o2ZTIyY2RkOTE5ZGRhMDZ6NjBybGpkNjVtNjAxNiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/TnEAizEotEufhmsTsI/giphy-downsized-large.gif',
  },
  {
    id: 'sunflower',
    year: 2025,
    name: same('Bald Sunflower'),
    featured: false,
    category: 'games',
    stack: ['JavaScript', 'HTML', 'CSS'],
    summary: {
      pt: 'Jogo da forca para uma ou duas pessoas, com trilha sonora.',
      en: 'A hangman game for one or two players, with a soundtrack.',
    },
    flow: [{ pt: 'Teclado físico ou virtual', en: 'Physical or virtual keyboard' }, { pt: 'Recorde salvo', en: 'Saved high score' }],
    details: {
      pt: 'Aceita acentos e palavras compostas, sem nenhuma biblioteca externa. As palavras são em português.',
      en: 'Handles accents and compound words, with no external libraries. Words are in Portuguese.',
    },
    demo: pages('Bald-Sunflower'),
    repos: [{ label: code, url: gh('Bald-Sunflower') }],
  },
]
