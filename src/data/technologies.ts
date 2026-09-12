import { TechItem } from '../types';
import { Language } from '../translations';

export const getTechnologies = (lang: Language = 'fr'): TechItem[] => {
  const isEn = lang === 'en';

  return [
    // Frontend & Creative
    {
      name: 'React',
      category: 'frontend',
      level: isEn ? 'Expert' : 'Expert',
      description: isEn
        ? 'Modular component architecture, modern hooks, and reactive ecosystem.'
        : 'Composants modulaires, hooks modernes & écosystème réactif.',
      highlight: true,
    },
    {
      name: 'Next.js',
      category: 'frontend',
      level: isEn ? 'Expert' : 'Expert',
      description: isEn
        ? 'SSR, hybrid App Router, streaming, and advanced SEO optimization.'
        : 'SSR, App Router hybride, streaming et optimisation SEO.',
      highlight: true,
    },
    {
      name: 'TypeScript',
      category: 'frontend',
      level: isEn ? 'Advanced' : 'Avancé',
      description: isEn
        ? 'Strict typing, runtime safety, and long-term codebase maintainability.'
        : 'Typage strict, sécurité au runtime et maintenabilité à long terme.',
      highlight: true,
    },
    {
      name: 'Tailwind CSS',
      category: 'frontend',
      level: isEn ? 'Expert' : 'Expert',
      description: isEn
        ? 'Lightning-fast utility-first architecture and design tokens.'
        : 'Architecture utility-first ultra-rapide et design tokens.',
      highlight: false,
    },
    {
      name: 'Motion',
      category: 'frontend',
      level: isEn ? 'Expert' : 'Expert',
      description: isEn
        ? 'Fluid 60fps animation choreography and declarative layout transitions.'
        : 'Chorégraphie d’animations fluides 60fps et transitions déclaratives.',
      highlight: true,
    },
    {
      name: 'Three.js / Canvas',
      category: 'frontend',
      level: isEn ? 'Advanced' : 'Avancé',
      description: isEn
        ? 'Lightweight shaders, targeted 3D scenes, and interactive particles.'
        : 'Shaders légers, expériences 3D ciblées et particules interactives.',
      highlight: false,
    },

    // Mobile
    {
      name: 'Flutter',
      category: 'mobile',
      level: isEn ? 'Expert' : 'Expert',
      description: isEn
        ? 'Unified iOS and Android applications with silky 120Hz native performance.'
        : 'Applications iOS et Android unifiées avec performance native 120Hz.',
      highlight: true,
    },
    {
      name: 'React Native',
      category: 'mobile',
      level: isEn ? 'Advanced' : 'Avancé',
      description: isEn
        ? 'Cross-platform mobile apps with custom native bridge integrations.'
        : 'Applications mobiles hybrides avec ponts natifs sur mesure.',
      highlight: false,
    },
    {
      name: 'Dart',
      category: 'mobile',
      level: isEn ? 'Expert' : 'Expert',
      description: isEn
        ? 'Blazing AOT compiler optimized for mobile and reactive systems execution.'
        : 'Compilateur AOT ultra-rapide pour mobile et systèmes réactifs.',
      highlight: true,
    },

    // Backend & APIs
    {
      name: 'Node.js',
      category: 'backend',
      level: isEn ? 'Expert' : 'Expert',
      description: isEn
        ? 'Asynchronous event-driven services, streaming, and high-concurrency architectures.'
        : 'Services asynchrones, streaming et microservices haute concurrence.',
      highlight: true,
    },
    {
      name: 'Laravel',
      category: 'backend',
      level: isEn ? 'Advanced' : 'Avancé',
      description: isEn
        ? 'Robust MVC patterns, reliable asynchronous job queues, and solid RESTful APIs.'
        : 'Architectures MVC robustes, files d’attente et APIs RESTful solides.',
      highlight: true,
    },
    {
      name: 'Go (Golang)',
      category: 'backend',
      level: isEn ? 'Advanced' : 'Avancé',
      description: isEn
        ? 'Hyper-fast microservices, low footprint stream processing, and network concurrency.'
        : 'Microservices hyper-rapides, traitement de flux et basse consommation.',
      highlight: false,
    },
    {
      name: 'PostgreSQL',
      category: 'backend',
      level: isEn ? 'Expert' : 'Expert',
      description: isEn
        ? 'Rock-solid relational databases, structured JSONB queries, and high reliability.'
        : 'Bases de données relationnelles fiables, JSONB et requêtes complexes.',
      highlight: true,
    },
    {
      name: 'MySQL',
      category: 'backend',
      level: isEn ? 'Advanced' : 'Avancé',
      description: isEn
        ? 'Proven relational storage with mature clustering and high read-throughput.'
        : 'Stockage persistant relationnel éprouvé et haute réplication.',
      highlight: false,
    },
    {
      name: 'Redis',
      category: 'backend',
      level: isEn ? 'Advanced' : 'Avancé',
      description: isEn
        ? 'Sub-millisecond in-memory cache, distributed locks, rate limiters, and pub/sub.'
        : 'Cache in-memory ultra-rapide, rate limiting et pub/sub.',
      highlight: false,
    },

    // Cloud & Devops
    {
      name: 'Docker',
      category: 'cloud',
      level: isEn ? 'Advanced' : 'Avancé',
      description: isEn
        ? 'Reproducible containerization from local development to production clusters.'
        : 'Conteneurisation reproductible du dev à la production.',
      highlight: false,
    },
    {
      name: 'Google Cloud / Cloud Run',
      category: 'cloud',
      level: isEn ? 'Expert' : 'Expert',
      description: isEn
        ? 'Serverless container orchestration with instant autoscaling and zero cold-start.'
        : 'Déploiement serverless conteneurisé à passage à l’échelle automatique.',
      highlight: true,
    },
    {
      name: 'Vercel / AWS',
      category: 'cloud',
      level: isEn ? 'Advanced' : 'Avancé',
      description: isEn
        ? 'Global edge delivery networks, distributed compute, and serverless backends.'
        : 'Edge networks, distribution mondiale et serverless functions.',
      highlight: false,
    },
    {
      name: 'CI / CD Pipelines',
      category: 'cloud',
      level: isEn ? 'Expert' : 'Expert',
      description: isEn
        ? 'Automated test suites, continuous builds, and zero-downtime rolling deploys.'
        : 'Tests automatisés, builds continus et déploiements zéro-downtime.',
      highlight: false,
    },
  ];
};

export const TECHNOLOGIES: TechItem[] = getTechnologies('fr');
