import { ProcessStep } from '../types';

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'DISCOVER',
    subtitle: 'Immersion & Déconstruction Stratégique',
    description: 'Nous plongeons dans votre écosystème, vos enjeux commerciaux et les attentes réelles de vos utilisateurs. Aucun code n’est écrit avant d’avoir identifié le levier d’impact maximal.',
    deliverables: [
      'Audit technique & concurrentiel',
      'Cartographie des parcours utilisateurs',
      'Spécifications des contraintes & opportunités'
    ],
    duration: 'Semaine 1'
  },
  {
    number: '02',
    title: 'DEFINE',
    subtitle: 'Architecture & Fondations Produit',
    description: 'Nous formalisons le périmètre d’intervention, l’architecture des données, la stack technologique optimale et la structure d’information. Chaque décision technique anticipe la montée en charge.',
    deliverables: [
      'Architecture logicielle & Schémas de base de données',
      'Arborescence & Wireframes fonctionnels',
      'Feuille de route & Jalons de livraison'
    ],
    duration: 'Semaine 2'
  },
  {
    number: '03',
    title: 'DESIGN',
    subtitle: 'Direction Artistique & Prototypage Vivant',
    description: 'Nous donnons vie à une identité visuelle distinctive, sans artifice inutile. Nous sculptons la typographie, les volumes, le rythme et les micro-interactions dans un design system pérenne.',
    deliverables: [
      'Design System complet & Tokens UI',
      'Maquettes haute fidélité desktop & mobile',
      'Prototypes interactifs avec chorégraphie de motion'
    ],
    duration: 'Semaines 3 - 4'
  },
  {
    number: '04',
    title: 'BUILD',
    subtitle: 'Ingénierie de Haute Précision',
    description: 'Nous transformons le design en code propre, typé et testé. Rendu fluide à 60 FPS, accessibilité rigoureuse, sécurité renforcée et intégration continue pour un contrôle qualité continu.',
    deliverables: [
      'Code source modulaire & documenté',
      'Animations cinématiques GPU-friendly',
      'Intégration d’APIs & Tests de charge rigoureux'
    ],
    duration: 'Semaines 5 - 8'
  },
  {
    number: '05',
    title: 'LAUNCH & SCALE',
    subtitle: 'Mise en Production & Évolution Continue',
    description: 'Déploiement sur une infrastructure cloud moderne (Cloud Run / AWS / Vercel), monitoring de performance en direct, formation de vos équipes et accompagnement post-lancement.',
    deliverables: [
      'Déploiement de production sans interruption',
      'Monitoring télémétrique & Rapports de performance',
      'Transfert de compétences & Documentation complète'
    ],
    duration: 'Semaine 9+'
  }
];
