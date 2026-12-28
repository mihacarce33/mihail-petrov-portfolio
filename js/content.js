// All lists on the page live here. Edit this file to update the site.
const JOBS = [
  {
    company: 'Vista Point', role: 'Full Stack Developer', place: 'Kochani, North Macedonia', when: 'Oct 2024 – Present',
    points: [
      'Built the first version of a Java and Lucene search service that matches customer names against the OFAC, EU, UN and UK sanctions lists, then automated how those lists are updated.',
      'Built dynamic customer questionnaires, configurable risk scoring and transaction monitoring for a compliance platform, and moved heavy calculations to background jobs with BullMQ.',
      'Built large parts of a KYC onboarding app for digital banking: an ownership-structure diagram editor, document review, information requests with threaded replies, sign-off and versioned approvals with an audit trail.',
      'Added dark and high-contrast (WCAG AAA) themes, a shared data table and a redesigned wire-transfer form to the banking platform.',
      'Built organisation accounts, calendar groups and embedded calendars for a scheduling product, made it installable with push notifications, and created its ChatGPT plugin and public API.',
      'Extended AI-assisted negative-news search with Gemini and multi-agent support, and moved AI research to queued jobs that report progress live.',
      'Moved a marketing site to server-rendered Angular with Contentful and Redis caching, and automated certificate renewal and database backups.',
    ],
    tech: ['Angular', 'TypeScript', 'Node.js', 'NestJS', 'Express', 'Java', 'MySQL', 'Sequelize', 'Redis', 'BullMQ', 'Contentful', 'Docker'],
  },
  {
    company: 'Vista Point', role: 'Software Development Intern', place: 'Kochani, North Macedonia', when: 'Jul 2024 – Sep 2024',
    points: [
      'Migrated a compliance application to a new codebase: data models, API controllers and the Angular front end.',
      'Kept on as a full-time developer at the end of the internship.',
    ],
    tech: ['Angular', 'TypeScript', 'Node.js', 'MySQL'],
  },
  {
    company: 'Algoritam Private High School', role: 'Freelance', place: 'Skopje, North Macedonia', when: 'Jan 2026 – Jul 2026',
    points: ['Maintained the school website: content and page updates, troubleshooting and support.'],
    tech: ['WordPress'],
  },
  {
    company: 'Vibe Coding Weekend Hackathon', role: 'Full Stack Developer', place: 'Green Hub Coworking Space, Kochani, North Macedonia', when: 'May 2026',
    points: [
      'Built a working gym management app in 48 hours in a team of five, using AI tools, with QR-code check-in, subscriptions and separate views for members, gym owners and admins.',
      'Wrote the admin area, where gym accounts are created and managed, worked on the visual redesign and made the app installable on a phone.',
      'Continued the app after the event as Fit Space, listed under Projects.',
    ],
    tech: ['Angular', 'TypeScript', 'Node.js', 'Express', 'MySQL', 'PWA'],
  },
];

// kind is the filter name. Leave url empty when there is no public code.
const PROJECTS = [
  { name: 'Fit Space', kind: 'Web', tech: 'Angular, Node.js, Express, MySQL', url: 'https://github.com/mihacarce33/Fit-Space',
    about: 'Gym management app that began as a hackathon team project, with QR-code scanning, subscriptions, visit history and separate views for members, gym owners and admins. Installs on a phone.' },
  { name: 'Education Knowledge Graph', kind: 'AI', tech: 'Python, FastAPI, RDF, SHACL, Ollama', url: 'https://github.com/mihacarce33/mk-education-knowledge-graph',
    about: 'Translates education ontologies into Macedonian with a local language model, adds data on Macedonian universities and validates the resulting graph.' },
  { name: 'Stock Market Prediction', kind: 'AI', tech: 'Python, LSTM', url: 'https://github.com/mihacarce33/macedonian-stock-prediction',
    about: 'Web app by a team of three that combines technical and fundamental analysis of Macedonian stocks with price prediction.' },
  { name: 'BookStore', kind: 'Web', tech: 'C#, ASP.NET Core MVC, Entity Framework Core', url: 'https://github.com/mihacarce33/Book-Store',
    about: 'Online bookshop built as a team project, with a catalogue, cart, checkout, user roles and an admin panel. Imports books from a public API.' },
  { name: 'ParkSmart', kind: 'Mobile', tech: 'React Native, Expo, Flask, PostgreSQL', url: '',
    about: 'Student team project: a parking app for Skopje where drivers report free spaces on a live map, with a leaderboard and an AI assistant.' },
];

const SKILLS = {
  'Languages': ['TypeScript', 'JavaScript', 'Java', 'SQL', 'Python', 'C#'],
  'Web & APIs': ['Angular', 'RxJS', 'Angular SSR', 'NestJS', 'Node.js', 'Express', 'ASP.NET Core', 'FastAPI', 'REST APIs', 'HTML', 'SCSS', 'Tailwind CSS', 'PrimeNG', 'PWA', 'Accessibility (WCAG)', 'SEO'],
  'Databases': ['MySQL', 'Redis', 'Sequelize', 'Relational design', 'Migrations'],
  'Search & AI': ['Lucene', 'OpenAI API', 'Gemini API', 'MCP', 'Ollama', 'LSTM'],
  'DevOps': ['Docker', 'Nginx', 'Jenkins', 'Git', 'GitHub', 'Bitbucket'],
  'Tools': ['BullMQ', 'Jest', 'Contentful', 'WordPress'],
};

const DEGREES = [
  { title: "Master's, Software Engineering", when: 'Oct 2026 – Jun 2027 (expected)', state: 'In progress' },
  { title: "Bachelor's, Software Engineering & Information Systems", when: 'Oct 2022 – Oct 2026', state: 'Graduated' },
];

const COURSES = [
  ['Algorithms', 'Data structures and problem solving.'],
  ['Databases', 'Relational modelling and SQL.'],
  ['Web Programming', 'Server-side web applications in Java.'],
  ['Software Design and Architecture', 'Designing and hosting a stock analysis app in a team.'],
  ['Web-Based Systems', 'Ontologies, linked data and knowledge graphs.'],
  ['Mobile Information Systems', 'Mobile apps in Dart.'],
];

const TAPE = ['Angular', 'NestJS', 'TypeScript', 'Node.js', 'Java', 'MySQL', 'Redis', 'BullMQ', 'Lucene', 'Docker', 'REST APIs', 'Express', 'Contentful', 'Python', 'C#', 'Tailwind CSS', 'Jenkins', 'Jest'];
