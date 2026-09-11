import { Service } from '../types';

export const SERVICES: Service[] = [
  {
    id: 'web-experiences',
    number: '01',
    title: 'Web Experiences',
    shortSummary: 'Sites immersifs, plateformes de marque et applications web à haut impact visuel et technique.',
    description: 'Nous concevons des environnements web qui transcendent le simple site vitrine. Animations narratives, micro-interactions 60 FPS, architecture moderne et accessibilité sans compromis pour marquer les esprits.',
    deliverables: [
      'Expériences de marque immersives',
      'Plateformes Web & Dashboards interactifs',
      'Sites éditoriaux & Portfolios d’envergure',
      'Optimisation performance Web Vitals (95+)'
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Motion', 'Tailwind CSS', 'WebGL / Canvas'],
    accentColor: '#0066FF',
    stats: '60 FPS Transitions'
  },
  {
    id: 'mobile-apps',
    number: '02',
    title: 'Mobile Apps',
    shortSummary: 'Applications mobiles iOS et Android natives ou cross-platform fluides, réactives et intuitives.',
    description: 'De l’ergonomie tactile aux architectures hors-ligne résilientes, nous créons des applications mobiles que vos utilisateurs gardent sur leur écran d’accueil et ouvrent quotidiennement avec plaisir.',
    deliverables: [
      'Applications cross-platform Flutter & React Native',
      'Design ergonomique natif iOS (Human Interface) & Android',
      'Synchronisation de données temps réel & Offline-first',
      'Intégration capteurs, biométrie, paiements in-app'
    ],
    technologies: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase', 'FastAPI'],
    accentColor: '#38BDF8',
    stats: 'Native 120Hz Gestures'
  },
  {
    id: 'digital-products',
    number: '03',
    title: 'Digital Products',
    shortSummary: 'Conception et développement de produits numériques complets, du prototype au scale-up.',
    description: 'Nous transformons des visions complexes en produits finis et rentables. De la découverte stratégique à l’ingénierie robuste, nous alignons vos objectifs business avec les besoins réels du marché.',
    deliverables: [
      'Validation de concept & MVP haute fidélité',
      'Architecture logicielle évolutive (Microservices / Modular)',
      'Développement Full-Stack de bout en bout',
      'Stratégie de monétisation & intégrations tierces'
    ],
    technologies: ['TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Redis', 'Docker'],
    accentColor: '#10B981',
    stats: 'End-to-End Ownership'
  },
  {
    id: 'ui-ux-design',
    number: '04',
    title: 'UI / UX Design',
    shortSummary: 'Design systems modulaires, direction artistique audacieuse et ergonomie chirurgicale.',
    description: 'Le design chez ALT-code n’est pas de la simple décoration : c’est une discipline d’ingénierie de la clarté. Nous créons des langages visuels durables, modulaires et directement implémentables en code.',
    deliverables: [
      'Design Systems modulaires & Documentation vivante',
      'Prototypes interactifs haute fidélité',
      'Audit d’utilisabilité & Tests utilisateurs réels',
      'Direction artistique & Typographie sur mesure'
    ],
    technologies: ['Figma', 'Design Tokens', 'Storybook', 'WCAG 2.1 AA', 'Motion Specs'],
    accentColor: '#F59E0B',
    stats: 'Atomic Design Systems'
  },
  {
    id: 'custom-platforms',
    number: '05',
    title: 'Custom Platforms',
    shortSummary: 'Solutions logicielles et infrastructures cloud adaptées aux défis métiers spécifiques.',
    description: 'Quand les outils génériques du marché ne suffisent plus, nous concevons des plateformes sur mesure capables de traiter des millions d’opérations avec une sécurité de niveau bancaire.',
    deliverables: [
      'APIs RESTful & GraphQL haute disponibilité',
      'Systèmes de facturation et traitement de paiements',
      'Portails d’administration & CRM d’entreprise',
      'Pipelines CI/CD & Déploiement Cloud automatisé'
    ],
    technologies: ['Go', 'Node.js', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS / Cloud Run'],
    accentColor: '#8B5CF6',
    stats: '99.99% Cloud SLA'
  }
];
