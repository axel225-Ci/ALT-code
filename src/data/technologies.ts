import { TechItem } from '../types';

export const TECHNOLOGIES: TechItem[] = [
  // Frontend & Creative
  { name: 'React', category: 'frontend', level: 'Expert', description: 'Composants modulaires, hooks modernes & écosystème réactif.', highlight: true },
  { name: 'Next.js', category: 'frontend', level: 'Expert', description: 'SSR, App Router hybride, streaming et optimisation SEO.', highlight: true },
  { name: 'TypeScript', category: 'frontend', level: 'Avancé', description: 'Typage strict, sécurité au runtime et maintenabilité à long terme.', highlight: true },
  { name: 'Tailwind CSS', category: 'frontend', level: 'Expert', description: 'Architecture utility-first ultra-rapide et design tokens.', highlight: false },
  { name: 'Motion', category: 'frontend', level: 'Expert', description: 'Chorégraphie d’animations fluides 60fps et transitions déclaratives.', highlight: true },
  { name: 'Three.js / Canvas', category: 'frontend', level: 'Avancé', description: 'Shaders légers, expériences 3D ciblées et particules interactives.', highlight: false },

  // Mobile
  { name: 'Flutter', category: 'mobile', level: 'Expert', description: 'Applications iOS et Android unifiées avec performance native 120Hz.', highlight: true },
  { name: 'React Native', category: 'mobile', level: 'Avancé', description: 'Applications mobiles hybrides avec ponts natifs sur mesure.', highlight: false },
  { name: 'Dart', category: 'mobile', level: 'Expert', description: 'Compilateur AOT ultra-rapide pour mobile et desktop.', highlight: false },

  // Backend & APIs
  { name: 'Node.js', category: 'backend', level: 'Expert', description: 'Services asynchrones, streaming et microservices haute concurrence.', highlight: true },
  { name: 'Laravel', category: 'backend', level: 'Avancé', description: 'Architectures MVC robustes, files d’attente et APIs RESTful solides.', highlight: true },
  { name: 'Go (Golang)', category: 'backend', level: 'Avancé', description: 'Microservices hyper-rapides, traitement de flux et basse consommation.', highlight: false },
  { name: 'PostgreSQL', category: 'backend', level: 'Expert', description: 'Bases de données relationnelles fiables, JSONB et requêtes complexes.', highlight: true },
  { name: 'MySQL', category: 'backend', level: 'Avancé', description: 'Stockage persistant relationnel éprouvé et haute réplication.', highlight: false },
  { name: 'Redis', category: 'backend', level: 'Avancé', description: 'Cache in-memory ultra-rapide, rate limiting et pub/sub.', highlight: false },

  // Cloud & Devops
  { name: 'Docker', category: 'cloud', level: 'Avancé', description: 'Conteneurisation reproductible du dev à la production.', highlight: false },
  { name: 'Google Cloud / Cloud Run', category: 'cloud', level: 'Expert', description: 'Déploiement serverless conteneurisé à passage à l’échelle automatique.', highlight: true },
  { name: 'Vercel / AWS', category: 'cloud', level: 'Avancé', description: 'Edge networks, distribution mondiale et serverless functions.', highlight: false },
  { name: 'CI / CD Pipelines', category: 'cloud', level: 'Expert', description: 'Tests automatisés, builds continus et déploiements zéro-downtime.', highlight: false }
];
