import { Service } from '../types';
import { Language } from '../translations';

export const getServices = (lang: Language = 'fr'): Service[] => {
  const isEn = lang === 'en';

  return [
    {
      id: 'web-experiences',
      number: '01',
      title: 'Web Experiences',
      shortSummary: isEn
        ? 'Immersive platforms, brand flagship sites, and high-impact web applications engineered for speed and visual distinction.'
        : 'Sites immersifs, plateformes de marque et applications web à haut impact visuel et technique.',
      description: isEn
        ? 'We build web environments that transcend standard corporate websites. Narrative animations, 60 FPS micro-interactions, modern architectures, and uncompromising accessibility to make an indelible mark.'
        : 'Nous concevons des environnements web qui transcendent le simple site vitrine. Animations narratives, micro-interactions 60 FPS, architecture moderne et accessibilité sans compromis pour marquer les esprits.',
      deliverables: isEn
        ? [
            'Immersive brand flagship experiences',
            'Interactive web platforms & dynamic dashboards',
            'Editorial digital publications & major portfolios',
            'Web Vitals performance optimization (95+ score)',
          ]
        : [
            'Expériences de marque immersives',
            'Plateformes Web & Dashboards interactifs',
            'Sites éditoriaux & Portfolios d’envergure',
            'Optimisation performance Web Vitals (95+)',
          ],
      technologies: ['React', 'Next.js', 'TypeScript', 'Motion', 'Tailwind CSS', 'WebGL / Canvas'],
      accentColor: '#0066FF',
      stats: '60 FPS Transitions',
    },
    {
      id: 'mobile-apps',
      number: '02',
      title: 'Mobile Apps',
      shortSummary: isEn
        ? 'Fluid, responsive, and intuitive iOS and Android mobile apps engineered with native performance.'
        : 'Applications mobiles iOS et Android natives ou cross-platform fluides, réactives et intuitives.',
      description: isEn
        ? 'From tactile ergonomics to resilient offline-first architectures, we engineer mobile applications that users keep on their home screen and launch daily with genuine pleasure.'
        : 'De l’ergonomie tactile aux architectures hors-ligne résilientes, nous créons des applications mobiles que vos utilisateurs gardent sur leur écran d’accueil et ouvrent quotidiennement avec plaisir.',
      deliverables: isEn
        ? [
            'Cross-platform Flutter & React Native applications',
            'Native tactile ergonomics (Apple HIG & Material 3)',
            'Real-time data sync & Offline-first persistence',
            'Device sensors, biometrics, and in-app payments',
          ]
        : [
            'Applications cross-platform Flutter & React Native',
            'Design ergonomique natif iOS (Human Interface) & Android',
            'Synchronisation de données temps réel & Offline-first',
            'Intégration capteurs, biométrie, paiements in-app',
          ],
      technologies: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase', 'FastAPI'],
      accentColor: '#38BDF8',
      stats: 'Native 120Hz Gestures',
    },
    {
      id: 'digital-products',
      number: '03',
      title: 'Digital Products',
      shortSummary: isEn
        ? 'End-to-end digital product design and software engineering, from concept MVP to enterprise scale.'
        : 'Conception et développement de produits numériques complets, du prototype au scale-up.',
      description: isEn
        ? 'We transform complex visions into refined, profitable digital products. From discovery sprints to robust systems engineering, we align business objectives with real market demand.'
        : 'Nous transformons des visions complexes en produits finis et rentables. De la découverte stratégique à l’ingénierie robuste, nous alignons vos objectifs business avec les besoins réels du marché.',
      deliverables: isEn
        ? [
            'Concept validation & high-fidelity interactive MVP',
            'Scalable software architecture (Modular / Microservices)',
            'Full-Stack end-to-end engineering',
            'Monetization strategy & critical third-party integrations',
          ]
        : [
            'Validation de concept & MVP haute fidélité',
            'Architecture logicielle évolutive (Microservices / Modular)',
            'Développement Full-Stack de bout en bout',
            'Stratégie de monétisation & intégrations tierces',
          ],
      technologies: ['TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Redis', 'Docker'],
      accentColor: '#10B981',
      stats: 'End-to-End Ownership',
    },
    {
      id: 'ui-ux-design',
      number: '04',
      title: 'UI / UX Design',
      shortSummary: isEn
        ? 'Modular design systems, bold art direction, and mathematical ergonomic clarity.'
        : 'Design systems modulaires, direction artistique audacieuse et ergonomie chirurgicale.',
      description: isEn
        ? 'Design at ALT-code is not superficial decoration: it is an engineering discipline of absolute clarity. We engineer lasting visual languages that translate directly into clean production code.'
        : 'Le design chez ALT-code n’est pas de la simple décoration : c’est une discipline d’ingénierie de la clarté. Nous créons des langages visuels durables, modulaires et directement implémentables en code.',
      deliverables: isEn
        ? [
            'Modular design systems & living design tokens',
            'High-fidelity interactive prototypes',
            'Usability audits & real user task validation',
            'Custom bespoke art direction & typography hierarchy',
          ]
        : [
            'Design Systems modulaires & Documentation vivante',
            'Prototypes interactifs haute fidélité',
            'Audit d’utilisabilité & Tests utilisateurs réels',
            'Direction artistique & Typographie sur mesure',
          ],
      technologies: ['Figma', 'Design Tokens', 'Storybook', 'WCAG 2.1 AA', 'Motion Specs'],
      accentColor: '#F59E0B',
      stats: 'Atomic Design Systems',
    },
    {
      id: 'custom-platforms',
      number: '05',
      title: 'Custom Platforms',
      shortSummary: isEn
        ? 'Tailored software architectures and cloud infrastructures built for demanding operational requirements.'
        : 'Solutions logicielles et infrastructures cloud adaptées aux défis métiers spécifiques.',
      description: isEn
        ? 'When off-the-shelf software falls short, we engineer custom platforms capable of processing millions of transactions with bank-grade resilience and zero friction.'
        : 'Quand les outils génériques du marché ne suffisent plus, nous concevons des plateformes sur mesure capables de traiter des millions d’opérations avec une sécurité de niveau bancaire.',
      deliverables: isEn
        ? [
            'High-availability RESTful & GraphQL APIs',
            'Automated billing and payment settlement engines',
            'Enterprise internal tooling & mission-critical portals',
            'Automated CI/CD pipelines & zero-downtime deployment',
          ]
        : [
            'APIs RESTful & GraphQL haute disponibilité',
            'Systèmes de facturation et traitement de paiements',
            'Portails d’administration & CRM d’entreprise',
            'Pipelines CI/CD & Déploiement Cloud automatisé',
          ],
      technologies: ['Go', 'Node.js', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS / Cloud Run'],
      accentColor: '#8B5CF6',
      stats: '99.99% Cloud SLA',
    },
  ];
};

export const SERVICES: Service[] = getServices('fr');
