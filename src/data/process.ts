import { ProcessStep } from '../types';
import { Language } from '../translations';

export const getProcessSteps = (lang: Language = 'fr'): ProcessStep[] => {
  const isEn = lang === 'en';

  return [
    {
      number: '01',
      title: 'DISCOVER',
      subtitle: isEn
        ? 'Strategic Immersion & Problem Deconstruction'
        : 'Immersion & Déconstruction Stratégique',
      description: isEn
        ? 'We dive into your business model, core operational challenges, and genuine user expectations. Not a single line of code is written until we have identified the maximum leverage point.'
        : 'Nous plongeons dans votre écosystème, vos enjeux commerciaux et les attentes réelles de vos utilisateurs. Aucun code n’est écrit avant d’avoir identifié le levier d’impact maximal.',
      deliverables: isEn
        ? [
            'Technical & competitive benchmark audit',
            'User journey mapping & friction analysis',
            'Architecture constraints & leverage specifications',
          ]
        : [
            'Audit technique & concurrentiel',
            'Cartographie des parcours utilisateurs',
            'Spécifications des contraintes & opportunités',
          ],
      duration: isEn ? 'Week 1' : 'Semaine 1',
    },
    {
      number: '02',
      title: 'DEFINE',
      subtitle: isEn
        ? 'Architecture & Product Foundations'
        : 'Architecture & Fondations Produit',
      description: isEn
        ? 'We formalize the technical scope, data schemas, optimal technology stack, and information hierarchy. Every engineering choice is made to anticipate scaling smoothly.'
        : 'Nous formalisons le périmètre d’intervention, l’architecture des données, la stack technologique optimale et la structure d’information. Chaque décision technique anticipe la montée en charge.',
      deliverables: isEn
        ? [
            'Software architecture diagrams & database schemas',
            'Information architecture & functional wireframes',
            'Engineering roadmap & sprint milestones',
          ]
        : [
            'Architecture logicielle & Schémas de base de données',
            'Arborescence & Wireframes fonctionnels',
            'Feuille de route & Jalons de livraison',
          ],
      duration: isEn ? 'Week 2' : 'Semaine 2',
    },
    {
      number: '03',
      title: 'DESIGN',
      subtitle: isEn
        ? 'Art Direction & Living Prototypes'
        : 'Direction Artistique & Prototypage Vivant',
      description: isEn
        ? 'We bring a distinctive visual identity to life, free of superficial fluff. We sculpt typography, density, spatial rhythm, and micro-interactions into an enduring design system.'
        : 'Nous donnons vie à une identité visuelle distinctive, sans artifice inutile. Nous sculptons la typographie, les volumes, le rythme et les micro-interactions dans un design system pérenne.',
      deliverables: isEn
        ? [
            'Full design system & codified UI tokens',
            'High-fidelity desktop and mobile layouts',
            'Interactive motion prototypes with easing curves',
          ]
        : [
            'Design System complet & Tokens UI',
            'Maquettes haute fidélité desktop & mobile',
            'Prototypes interactifs avec chorégraphie de motion',
          ],
      duration: isEn ? 'Weeks 3 - 4' : 'Semaines 3 - 4',
    },
    {
      number: '04',
      title: 'BUILD',
      subtitle: isEn
        ? 'High-Precision Software Engineering'
        : 'Ingénierie de Haute Précision',
      description: isEn
        ? 'We transform interactive designs into clean, strictly typed, and thoroughly tested production code. 60 FPS fluidity, rigorous accessibility, hardened security, and continuous delivery.'
        : 'Nous transformons le design en code propre, typé et testé. Rendu fluide à 60 FPS, accessibilité rigoureuse, sécurité renforcée et intégration continue pour un contrôle qualité continu.',
      deliverables: isEn
        ? [
            'Modular, documented source code repository',
            'GPU-friendly cinematic animations and layouts',
            'API integrations & rigorous load/stress testing',
          ]
        : [
            'Code source modulaire & documenté',
            'Animations cinématiques GPU-friendly',
            'Intégration d’APIs & Tests de charge rigoureux',
          ],
      duration: isEn ? 'Weeks 5 - 8' : 'Semaines 5 - 8',
    },
    {
      number: '05',
      title: 'LAUNCH & SCALE',
      subtitle: isEn
        ? 'Production Release & Ongoing Evolution'
        : 'Mise en Production & Évolution Continue',
      description: isEn
        ? 'Deployment onto modern cloud infrastructures (Cloud Run / AWS / Vercel), live performance monitoring, internal team handover, and proactive post-launch support.'
        : 'Déploiement sur une infrastructure cloud moderne (Cloud Run / AWS / Vercel), monitoring de performance en direct, formation de vos équipes et accompagnement post-lancement.',
      deliverables: isEn
        ? [
            'Zero-downtime production cutover & deployment',
            'Telemetry monitoring & Core Web Vitals reports',
            'Technical knowledge transfer & documentation',
          ]
        : [
            'Déploiement de production sans interruption',
            'Monitoring télémétrique & Rapports de performance',
            'Transfert de compétences & Documentation complète',
          ],
      duration: isEn ? 'Week 9+' : 'Semaine 9+',
    },
  ];
};

export const PROCESS_STEPS: ProcessStep[] = getProcessSteps('fr');
