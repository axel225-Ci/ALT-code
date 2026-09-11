import { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'aged',
    slug: 'aged',
    title: 'AGED',
    subtitle: 'Next-Gen Education & Adaptive Learning Ecosystem',
    category: 'Education Platform',
    year: '2025',
    client: 'AGED Foundation & Academics',
    featured: true,
    shortDescription: 'Une plateforme éducative immersive réinventant le parcours d’apprentissage pour des milliers d’étudiants grâce à une expérience fluide et un moteur d’évaluation adaptatif.',
    description: 'Conçue pour abolir la friction dans l’accès aux savoirs supérieurs, la plateforme AGED combine architecture cloud distribuée, interfaces d’apprentissage immersives et parcours personnalisés en temps réel.',
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop',
    coverAccentColor: '#0066FF',
    technologies: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'WebSockets', 'Redis'],
    websiteUrl: 'https://aged-education.example.org',
    githubUrl: 'https://github.com/alt-code-studio/aged-platform',
    challenge: 'Les solutions éducatives existantes souffraient d’une ergonomie fragmentée, de temps de chargement prohibitifs sur les réseaux mobiles à faible bande passante, et d’un manque total d’engagement des apprenants lors des modules asynchrones.',
    approach: 'ALT-code a repensé l’architecture de bout en bout en appliquant des principes d’UI minimaliste axée sur la concentration (zero cognitive clutter), un moteur de rendu de cours ultra-léger (<80KB initial payload) et un pipeline de streaming de leçons adaptatif.',
    solution: 'Développement d’une application web complète avec synchronisation hors-ligne, tableau de bord analytique pour les formateurs, lecteur de contenu interactif avec annotations collaboratives et algorithme de révision espacée intégré.',
    keyFeatures: [
      'Lecteur de cours adaptatif zéro-latence avec prise de notes synchronisée',
      'Système d’évaluation interactif avec feedback instantané',
      'Architecture offline-first avec synchronisation automatique en tâche de fond',
      'Portail enseignant avec métriques de progression en temps réel'
    ],
    results: [
      { value: '45k+', label: 'Étudiants actifs', subtext: 'à travers 8 pays' },
      { value: '99.4%', label: 'Score d’accessibilité', subtext: 'audit Lighthouse WCAG AA' },
      { value: '3.8x', label: 'Rétention moyenne', subtext: 'vs ancienne infrastructure' }
    ],
    gallery: [
      {
        type: 'interface',
        title: 'Workspace de l’apprenant',
        caption: 'Interface épurée favorisant l’immersion cognitive avec mode focus et repères visuels non intrusifs.',
        imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop',
        aspect: 'wide'
      },
      {
        type: 'interface',
        title: 'Moteur de progression',
        caption: 'Visualisation dynamique de l’arbre des compétences acquises et des parcours recommandés.',
        imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200&auto=format&fit=crop',
        aspect: 'wide'
      }
    ],
    testimonial: {
      quote: 'L’équipe ALT-code a transformé notre vision pédagogique en un produit d’une fluidité sans précédent. Nos étudiants adorent l’expérience.',
      author: 'Dr. Jean-Marc Kouamé',
      role: 'Directeur Académique, AGED'
    }
  },
  {
    id: 'nouchimind',
    slug: 'nouchimind',
    title: 'NouchiMind',
    subtitle: 'Cultural & AI-Driven Mobile Experience',
    category: 'Mobile Experience',
    year: '2025',
    client: 'NouchiMind Cultural Labs',
    featured: true,
    shortDescription: 'Une expérience mobile hybride célébrant l’argot ivoirien et la culture urbaine africaine via un moteur d’exploration sémantique et audio interactif.',
    description: 'NouchiMind est un produit culturel contemporain qui préserve et dynamise le langage urbain ivoirien (le Nouchi). Conçu pour le geste mobile, il allie restitution phonétique, étymologie visuelle et micro-interactions sonores réactives.',
    coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop',
    coverAccentColor: '#38BDF8',
    technologies: ['Flutter', 'Dart', 'Node.js', 'FastAPI', 'PostgreSQL', 'Web Audio API', 'Vector Embeddings'],
    websiteUrl: 'https://nouchimind.app',
    githubUrl: 'https://github.com/alt-code-studio/nouchimind-core',
    challenge: 'Traduire la richesse d’une langue vivante orale, mouvante et contextuelle dans une interface moderne sans tomber dans le dictionnaire austère ni le folklore superficiel.',
    approach: 'Nous avons conçu une navigation gestuelle basée sur le swipe et la découverte organique, couplée à un moteur de recherche contextuel capable d’interpréter les nuances d’intonation et les expressions contemporaines.',
    solution: 'Une application mobile fluide construite avec Flutter, dotée d’un visualiseur d’ondes sonores en temps réel, de fiches expressions interactives avec partages sociaux générés dynamiquement et d’un mode quiz communautaire.',
    keyFeatures: [
      'Moteur d’exploration contextuelle avec indexation phonétique et sémantique',
      'Lecteur audio haute fidélité avec visualiseur spectral réactif',
      'Générateur de cartes visuelles exportables pour réseaux sociaux',
      'Mode hors-ligne complet avec base de données locale optimisée'
    ],
    results: [
      { value: '120k+', label: 'Téléchargements', subtext: 'en 3 mois post-lancement' },
      { value: '60 fps', label: 'Fluidité constante', subtext: 'sur 98% des terminaux cibles' },
      { value: '4.9/5', label: 'Note moyenne', subtext: 'App Store & Google Play' }
    ],
    gallery: [
      {
        type: 'interface',
        title: 'Explorateur d’expressions',
        caption: 'Cartographie des nuances lexicales avec lecture audio immédiate et exemples de rue authentiques.',
        imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop',
        aspect: 'wide'
      },
      {
        type: 'interface',
        title: 'Génération visuelle de cartes',
        caption: 'Export dynamique de typographies d’art pour un partage viral sur TikTok et Instagram.',
        imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
        aspect: 'wide'
      }
    ],
    testimonial: {
      quote: 'ALT-code a capturé l’âme exacte de notre mouvement culturel. Le design est pointu, moderne et ultra-rapide.',
      author: 'Aïcha Diallo',
      role: 'Curatrice en chef, NouchiMind'
    }
  },
  {
    id: 'denkash',
    slug: 'denkash',
    title: 'DenKash',
    subtitle: 'Modern Financial Management & Wealth Suite',
    category: 'Financial Management',
    year: '2024',
    client: 'DenKash Fintech Group',
    featured: true,
    shortDescription: 'La suite fintech qui unifie trésorerie multi-devises, paiements interentreprises instantanés et analyse prédictive des flux de trésorerie.',
    description: 'Dans un contexte où les PME africaines jonglent entre monnaies locales, mobile money et flux bancaires internationaux, DenKash centralise l’ensemble des opérations financières sous une interface haute précision.',
    coverImage: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1600&auto=format&fit=crop',
    coverAccentColor: '#10B981',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Go', 'PostgreSQL', 'Kafka', 'Chart.js'],
    websiteUrl: 'https://denkash.finance',
    githubUrl: 'https://github.com/alt-code-studio/denkash-web',
    challenge: 'Présenter des volumes de données financières complexes (taux de change en direct, réconciliation bancaire, prévisions de cash-flow) sans noyer l’utilisateur sous des tableaux arides.',
    approach: 'Construction d’une hiérarchie typographique stricte, utilisation d’une grille dense inspirée des terminaux financiers institutionnels, et conception de graphiques vectoriels sur mesure avec temps de rendu sous les 16ms.',
    solution: 'Plateforme web monopage ultra-performante intégrant réconciliation automatique, alertes de solde prédictives, gestion multi-utilisateurs avec matrice de droits granulaires et sécurité bancaire certifiée.',
    keyFeatures: [
      'Dashboard unifié multi-comptes avec conversion temps réel FCFA, EUR, USD',
      'Moteur de réconciliation automatique des transactions mobile money',
      'Génération instantanée de rapports fiscaux et prévisionnels exportables',
      'Contrôle d’accès d’entreprise avec validation à double signature'
    ],
    results: [
      { value: '$18M+', label: 'Volume mensuel traité', subtext: 'en rythme de croisière' },
      { value: '0.12s', label: 'Temps de réponse moyen', subtext: 'sur les requêtes analytics' },
      { value: '99.99%', label: 'Disponibilité système', subtext: 'sur 12 mois consécutifs' }
    ],
    gallery: [
      {
        type: 'interface',
        title: 'Terminal de trésorerie',
        caption: 'Aperçu consolidé des liquidités avec indicateurs de volatilité et projections à 30 jours.',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
        aspect: 'wide'
      },
      {
        type: 'interface',
        title: 'Visualisation des flux inter-bancaires',
        caption: 'Graphiques d’allocation des capitaux avec filtrage par devise et centre de coûts.',
        imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
        aspect: 'wide'
      }
    ],
    testimonial: {
      quote: 'ALT-code a livré une plateforme qui rivalise sans rougir avec les géants de Wall Street et de la Silicon Valley.',
      author: 'Seydou Touré',
      role: 'CEO & Co-Fondateur, DenKash'
    }
  },
  {
    id: 'ecocity',
    slug: 'ecocity',
    title: 'EcoCity',
    subtitle: 'Smart Urban Logistics & Municipal Dashboard',
    category: 'Smart Urban Platform',
    year: '2024',
    client: 'EcoCity Urban Technologies',
    featured: false,
    shortDescription: 'Un système de supervision urbaine en temps réel permettant aux métropoles de superviser la collecte de déchets et l’optimisation énergétique des quartiers.',
    description: 'EcoCity connecte des milliers de capteurs IoT disséminés dans la ville à une console centrale de pilotage. Les opérateurs municipaux visualisent les flux, anticipent les congestions et diminuent l’empreinte carbone des opérations de voirie.',
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop',
    coverAccentColor: '#06B6D4',
    technologies: ['React', 'Mapbox GL', 'Node.js', 'TimescaleDB', 'Tailwind CSS', 'MQTT', 'Docker'],
    websiteUrl: 'https://ecocity-smart.io',
    githubUrl: 'https://github.com/alt-code-studio/ecocity-dashboard',
    challenge: 'Afficher en temps réel sur une carte interactive plus de 15 000 points de données télémétriques avec mise à jour continue à 5Hz sans faire chuter le framerate du navigateur.',
    approach: 'Exploitation de shaders WebGL via Mapbox GL, clustering côté client optimisé dans des Web Workers dédiés, et compression binaire des paquets de télémétrie via WebSocket.',
    solution: 'Console d’exploitation urbaine avec carte thermographique interactive, calcul d’itinéraires éco-responsables pour les flottes de véhicules et déclenchement automatisé d’alertes de maintenance.',
    keyFeatures: [
      'Visualisation cartographique 3D avec rendu GPU de 15k+ nœuds connectés',
      'Calculateur de tournées à empreinte carbone minimale basé sur le trafic réel',
      'Système d’alertes de débordement et de pannes avec géolocalisation d’urgence',
      'Module de simulation prédictive pour la planification urbaine à long terme'
    ],
    results: [
      { value: '-28%', label: 'Consommation carburant', subtext: 'constatée sur les flottes partenaires' },
      { value: '60 FPS', label: 'Rendu cartographique', subtext: 'même avec 15 000 nœuds actifs' },
      { value: '3 Villes', label: 'Déploiements pilotes', subtext: 'en exploitation continue' }
    ],
    gallery: [
      {
        type: 'interface',
        title: 'Supervision cartographique globale',
        caption: 'Heatmap vectorielle des taux de remplissage des bennes et statut des réseaux de capteurs.',
        imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?q=80&w=1200&auto=format&fit=crop',
        aspect: 'wide'
      }
    ],
    testimonial: {
      quote: 'Grâce à la précision de l’interface conçue par ALT-code, nos équipes de supervision ont gagné un temps précieux chaque jour.',
      author: 'Marie N’Guessan',
      role: 'Directrice des Opérations Smart City'
    }
  },
  {
    id: 'hotel-hudson',
    slug: 'hotel-hudson',
    title: 'Hôtel Hudson',
    subtitle: 'Luxury Hospitality & Bespoke Booking Experience',
    category: 'Luxury Hospitality',
    year: '2024',
    client: 'The Hudson Hotel Collection',
    featured: false,
    shortDescription: 'Une expérience de marque éditoriale et un moteur de réservation sur mesure pour un établissement boutique 5 étoiles au cœur de Manhattan.',
    description: 'Alliant l’élégance intemporelle de l’hôtellerie de luxe à une technologie de réservation ultra-fluide, le site d’Hôtel Hudson transforme chaque visiteur en hôte privilégié dès le premier coup d’œil.',
    coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600&auto=format&fit=crop',
    coverAccentColor: '#D97706',
    technologies: ['React', 'Next.js', 'Motion', 'Tailwind CSS', 'Stripe Elements', 'Headless CMS'],
    websiteUrl: 'https://hotel-hudson-boutique.example.com',
    githubUrl: 'https://github.com/alt-code-studio/hotel-hudson-web',
    challenge: 'Les moteurs de réservation tiers standard dégradaient l’image de marque de l’hôtel avec des formulaires impersonnels et un taux d’abandon de panier supérieur à 65%.',
    approach: 'Création d’un parcours de réservation sans rupture, intégré directement dans l’expérience de navigation visuelle des suites et services avec transitions cinématiques entre découverte et paiement.',
    solution: 'Site éditorial full-viewport avec visites virtuelles interactives, calendrier de disponibilité temps réel fluide, options de conciergerie personnalisables et tunnel de paiement ultra-rapide via Apple Pay et Google Pay.',
    keyFeatures: [
      'Tunnel de réservation intégré en 3 étapes avec tarification dynamique en direct',
      'Navigation immersive plein écran avec transitions typographiques douces',
      'Module de conciergerie digitale pour la sélection de services sur mesure',
      'Support multi-langues et multi-devises instantané sans rechargement de page'
    ],
    results: [
      { value: '+42%', label: 'Réservations directes', subtext: 'évitant les commissions OTA' },
      { value: '1.4s', label: 'Temps de chargement', subtext: 'visuels ultra-HD optimisés WebP' },
      { value: '98%', label: 'Avis positifs', subtext: 'sur le parcours client digital' }
    ],
    gallery: [
      {
        type: 'interface',
        title: 'Sélection immersive des suites',
        caption: 'Mise en scène photographique plein écran avec fiche technique détaillée et vue 360°.',
        imageUrl: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop',
        aspect: 'wide'
      }
    ],
    testimonial: {
      quote: 'ALT-code a su capturer l’esprit exclusif de notre maison tout en créant une machine de réservation redoutablement efficace.',
      author: 'Edward Vance',
      role: 'Directeur Général, The Hudson Collection'
    }
  }
];
