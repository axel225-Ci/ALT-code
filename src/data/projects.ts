import { Project } from '../types';
import { Language } from '../translations';

export const getProjects = (lang: Language = 'fr'): Project[] => {
  const isEn = lang === 'en';

  return [
    {
      id: 'aged',
      slug: 'aged',
      title: 'AGED',
      subtitle: isEn
        ? 'Next-Gen Education & Adaptive Learning Ecosystem'
        : 'Next-Gen Education & Adaptive Learning Ecosystem',
      category: isEn ? 'Education Platform' : 'Plateforme Éducative',
      year: '2025',
      client: 'AGED Foundation & Academics',
      featured: true,
      shortDescription: isEn
        ? 'An immersive educational platform reimagining the learning journey for thousands of students through a seamless experience and an adaptive evaluation engine.'
        : 'Une plateforme éducative immersive réinventant le parcours d’apprentissage pour des milliers d’étudiants grâce à une expérience fluide et un moteur d’évaluation adaptatif.',
      description: isEn
        ? 'Designed to eliminate friction in accessing higher education, the AGED platform combines distributed cloud architecture, immersive learning interfaces, and real-time personalized pathways.'
        : 'Conçue pour abolir la friction dans l’accès aux savoirs supérieurs, la plateforme AGED combine architecture cloud distribuée, interfaces d’apprentissage immersives et parcours personnalisés en temps réel.',
      coverImage:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop',
      coverAccentColor: '#0066FF',
      technologies: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'WebSockets', 'Redis'],
      websiteUrl: 'https://aged-education.example.org',
      githubUrl: 'https://github.com/alt-code-studio/aged-platform',
      challenge: isEn
        ? 'Legacy educational solutions suffered from fragmented usability, prohibitive load times on low-bandwidth mobile networks, and a complete lack of student engagement during asynchronous modules.'
        : 'Les solutions éducatives existantes souffraient d’une ergonomie fragmentée, de temps de chargement prohibitifs sur les réseaux mobiles à faible bande passante, et d’un manque total d’engagement des apprenants lors des modules asynchrones.',
      approach: isEn
        ? 'ALT-code overhauled the architecture end-to-end by implementing minimalist UI principles focused on cognitive focus (zero clutter), an ultra-light course rendering engine (<80KB initial payload), and an adaptive lesson streaming pipeline.'
        : 'ALT-code a repensé l’architecture de bout en bout en appliquant des principes d’UI minimaliste axée sur la concentration (zero cognitive clutter), un moteur de rendu de cours ultra-léger (<80KB initial payload) et un pipeline de streaming de leçons adaptatif.',
      solution: isEn
        ? 'Development of a comprehensive web application featuring offline synchronization, instructor analytics dashboard, interactive content player with collaborative annotations, and a built-in spaced repetition algorithm.'
        : 'Développement d’une application web complète avec synchronisation hors-ligne, tableau de bord analytique pour les formateurs, lecteur de contenu interactif avec annotations collaboratives et algorithme de révision espacée intégré.',
      keyFeatures: isEn
        ? [
            'Zero-latency adaptive course player with synchronized note-taking',
            'Interactive assessment engine with instant feedback',
            'Offline-first architecture with automatic background synchronization',
            'Instructor portal with real-time student progression metrics',
          ]
        : [
            'Lecteur de cours adaptatif zéro-latence avec prise de notes synchronisée',
            'Système d’évaluation interactif avec feedback instantané',
            'Architecture offline-first avec synchronisation automatique en tâche de fond',
            'Portail enseignant avec métriques de progression en temps réel',
          ],
      results: isEn
        ? [
            { value: '45k+', label: 'Active Students', subtext: 'across 8 countries' },
            { value: '99.4%', label: 'Accessibility Score', subtext: 'Lighthouse WCAG AA audit' },
            { value: '3.8x', label: 'Average Retention', subtext: 'vs legacy infrastructure' },
          ]
        : [
            { value: '45k+', label: 'Étudiants actifs', subtext: 'à travers 8 pays' },
            { value: '99.4%', label: 'Score d’accessibilité', subtext: 'audit Lighthouse WCAG AA' },
            { value: '3.8x', label: 'Rétention moyenne', subtext: 'vs ancienne infrastructure' },
          ],
      gallery: [
        {
          type: 'interface',
          title: isEn ? 'Student Workspace' : 'Workspace de l’apprenant',
          caption: isEn
            ? 'Streamlined interface fostering cognitive focus with dedicated distraction-free mode.'
            : 'Interface épurée favorisant l’immersion cognitive avec mode focus et repères visuels non intrusifs.',
          imageUrl:
            'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop',
          aspect: 'wide',
        },
        {
          type: 'interface',
          title: isEn ? 'Progress Engine' : 'Moteur de progression',
          caption: isEn
            ? 'Dynamic visualization of acquired skill trees and recommended learning paths.'
            : 'Visualisation dynamique de l’arbre des compétences acquises et des parcours recommandés.',
          imageUrl:
            'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200&auto=format&fit=crop',
          aspect: 'wide',
        },
      ],
      testimonial: {
        quote: isEn
          ? 'The ALT-code team transformed our educational vision into a product of unprecedented fluidity. Our students love the experience.'
          : 'L’équipe ALT-code a transformé notre vision pédagogique en un produit d’une fluidité sans précédent. Nos étudiants adorent l’expérience.',
        author: 'Dr. Jean-Marc Kouamé',
        role: isEn ? 'Academic Director, AGED' : 'Directeur Académique, AGED',
      },
    },
    {
      id: 'nouchimind',
      slug: 'nouchimind',
      title: 'NouchiMind',
      subtitle: isEn
        ? 'Cultural & AI-Driven Mobile Experience'
        : 'Cultural & AI-Driven Mobile Experience',
      category: isEn ? 'Mobile Experience' : 'Expérience Mobile',
      year: '2025',
      client: 'NouchiMind Cultural Labs',
      featured: true,
      shortDescription: isEn
        ? 'A hybrid mobile experience celebrating Ivorian slang and African urban culture via an interactive semantic and audio exploration engine.'
        : 'Une expérience mobile hybride célébrant l’argot ivoirien et la culture urbaine africaine via un moteur d’exploration sémantique et audio interactif.',
      description: isEn
        ? 'NouchiMind is a contemporary cultural product that preserves and energizes Ivorian urban slang (Nouchi). Built for mobile gestures, it pairs phonetic playback, visual etymology, and reactive audio micro-interactions.'
        : 'NouchiMind est un produit culturel contemporain qui préserve et dynamise le langage urbain ivoirien (le Nouchi). Conçu pour le geste mobile, il allie restitution phonétique, étymologie visuelle et micro-interactions sonores réactives.',
      coverImage:
        'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop',
      coverAccentColor: '#38BDF8',
      technologies: ['Flutter', 'Dart', 'Node.js', 'FastAPI', 'PostgreSQL', 'Web Audio API', 'Vector Embeddings'],
      websiteUrl: 'https://nouchimind.app',
      githubUrl: 'https://github.com/alt-code-studio/nouchimind-core',
      challenge: isEn
        ? 'Translating the richness of a living, evolving, and contextual oral language into a modern interface without falling into dry dictionary formats or superficial folklore.'
        : 'Traduire la richesse d’une langue vivante orale, mouvante et contextuelle dans une interface moderne sans tomber dans le dictionnaire austère ni le folklore superficiel.',
      approach: isEn
        ? 'We designed a gesture-driven navigation based on swiping and organic discovery, paired with a contextual search engine capable of interpreting nuances of intonation and contemporary expressions.'
        : 'Nous avons conçu une navigation gestuelle basée sur le swipe et la découverte organique, couplée à un moteur de recherche contextuel capable d’interpréter les nuances d’intonation et les expressions contemporaines.',
      solution: isEn
        ? 'A fluid mobile application built with Flutter, featuring real-time audio waveform visualization, interactive expression cards with dynamically generated social exports, and a community quiz mode.'
        : 'Une application mobile fluide construite avec Flutter, dotée d’un visualiseur d’ondes sonores en temps réel, de fiches expressions interactives avec partages sociaux générés dynamiquement et d’un mode quiz communautaire.',
      keyFeatures: isEn
        ? [
            'Contextual exploration engine with phonetic and semantic indexing',
            'High-fidelity audio player with reactive spectral visualizer',
            'Exportable visual card generator for social networks',
            'Complete offline mode with optimized local database',
          ]
        : [
            'Moteur d’exploration contextuelle avec indexation phonétique et sémantique',
            'Lecteur audio haute fidélité avec visualiseur spectral réactif',
            'Générateur de cartes visuelles exportables pour réseaux sociaux',
            'Mode hors-ligne complet avec base de données locale optimisée',
          ],
      results: isEn
        ? [
            { value: '120k+', label: 'Downloads', subtext: 'in 3 months post-launch' },
            { value: '60 fps', label: 'Consistent Fluidity', subtext: 'across 98% of target devices' },
            { value: '4.9/5', label: 'Average Rating', subtext: 'App Store & Google Play' },
          ]
        : [
            { value: '120k+', label: 'Téléchargements', subtext: 'en 3 mois post-lancement' },
            { value: '60 fps', label: 'Fluidité constante', subtext: 'sur 98% des terminaux cibles' },
            { value: '4.9/5', label: 'Note moyenne', subtext: 'App Store & Google Play' },
          ],
      gallery: [
        {
          type: 'interface',
          title: isEn ? 'Expression Explorer' : 'Explorateur d’expressions',
          caption: isEn
            ? 'Mapping lexical nuances with instant audio playback and authentic street examples.'
            : 'Cartographie des nuances lexicales avec lecture audio immédiate et exemples de rue authentiques.',
          imageUrl:
            'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop',
          aspect: 'wide',
        },
        {
          type: 'interface',
          title: isEn ? 'Visual Card Generation' : 'Génération visuelle de cartes',
          caption: isEn
            ? 'Dynamic export of custom typographic art for viral sharing on social platforms.'
            : 'Export dynamique de typographies d’art pour un partage viral sur TikTok et Instagram.',
          imageUrl:
            'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
          aspect: 'wide',
        },
      ],
      testimonial: {
        quote: isEn
          ? 'ALT-code captured the exact soul of our cultural movement. The design is sharp, modern, and lightning fast.'
          : 'ALT-code a capturé l’âme exacte de notre mouvement culturel. Le design est pointu, moderne et ultra-rapide.',
        author: 'Aïcha Diallo',
        role: isEn ? 'Lead Curator, NouchiMind' : 'Curatrice en chef, NouchiMind',
      },
    },
    {
      id: 'denkash',
      slug: 'denkash',
      title: 'DenKash',
      subtitle: isEn
        ? 'Modern Financial Management & Wealth Suite'
        : 'Modern Financial Management & Wealth Suite',
      category: isEn ? 'Financial Management' : 'Gestion Financière',
      year: '2024',
      client: 'DenKash Fintech Group',
      featured: true,
      shortDescription: isEn
        ? 'The fintech suite unifying multi-currency treasury, instant B2B settlements, and predictive cash flow analytics.'
        : 'La suite fintech qui unifie trésorerie multi-devises, paiements interentreprises instantanés et analyse prédictive des flux de trésorerie.',
      description: isEn
        ? 'In a landscape where African SMBs juggle local currencies, mobile money, and cross-border bank flows, DenKash centralizes all financial operations under a high-precision interface.'
        : 'Dans un contexte où les PME africaines jonglent entre monnaies locales, mobile money et flux bancaires internationaux, DenKash centralise l’ensemble des opérations financières sous une interface haute précision.',
      coverImage:
        'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1600&auto=format&fit=crop',
      coverAccentColor: '#10B981',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Go', 'PostgreSQL', 'Kafka', 'Chart.js'],
      websiteUrl: 'https://denkash.finance',
      githubUrl: 'https://github.com/alt-code-studio/denkash-web',
      challenge: isEn
        ? 'Displaying complex volumes of financial data (live FX rates, bank reconciliation, cash-flow forecasting) without overwhelming the user with barren data tables.'
        : 'Présenter des volumes de données financières complexes (taux de change en direct, réconciliation bancaire, prévisions de cash-flow) sans noyer l’utilisateur sous des tableaux arides.',
      approach: isEn
        ? 'Establishing a strict typographic hierarchy, leveraging a dense grid inspired by institutional financial terminals, and engineering custom vector charts with sub-16ms render times.'
        : 'Construction d’une hiérarchie typographique stricte, utilisation d’une grille dense inspirée des terminaux financiers institutionnels, et conception de graphiques vectoriels sur mesure avec temps de rendu sous les 16ms.',
      solution: isEn
        ? 'High-performance single-page web platform featuring automated reconciliation, predictive balance alerts, multi-user management with granular permission matrices, and certified banking security.'
        : 'Plateforme web monopage ultra-performante intégrant réconciliation automatique, alertes de solde prédictives, gestion multi-utilisateurs avec matrice de droits granulaires et sécurité bancaire certifiée.',
      keyFeatures: isEn
        ? [
            'Unified multi-account dashboard with real-time conversion for XOF, EUR, USD',
            'Automated reconciliation engine for mobile money transactions',
            'Instant generation of exportable fiscal and forecast reports',
            'Enterprise access control with dual-signature approval workflows',
          ]
        : [
            'Dashboard unifié multi-comptes avec conversion temps réel FCFA, EUR, USD',
            'Moteur de réconciliation automatique des transactions mobile money',
            'Génération instantanée de rapports fiscaux et prévisionnels exportables',
            'Contrôle d’accès d’entreprise avec validation à double signature',
          ],
      results: isEn
        ? [
            { value: '$18M+', label: 'Monthly Volume Processed', subtext: 'at standard operational pace' },
            { value: '0.12s', label: 'Average Query Latency', subtext: 'on complex analytical aggregations' },
            { value: '99.99%', label: 'System Uptime', subtext: 'across 12 consecutive months' },
          ]
        : [
            { value: '$18M+', label: 'Volume mensuel traité', subtext: 'en rythme de croisière' },
            { value: '0.12s', label: 'Temps de réponse moyen', subtext: 'sur les requêtes analytics' },
            { value: '99.99%', label: 'Disponibilité système', subtext: 'sur 12 mois consécutifs' },
          ],
      gallery: [
        {
          type: 'interface',
          title: isEn ? 'Treasury Terminal' : 'Terminal de trésorerie',
          caption: isEn
            ? 'Consolidated liquidity overview with volatility indicators and 30-day forecast models.'
            : 'Aperçu consolidé des liquidités avec indicateurs de volatilité et projections à 30 jours.',
          imageUrl:
            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
          aspect: 'wide',
        },
        {
          type: 'interface',
          title: isEn ? 'Inter-Banking Flow Visualizer' : 'Visualisation des flux inter-bancaires',
          caption: isEn
            ? 'Capital allocation charts with currency and cost-center filtering.'
            : 'Graphiques d’allocation des capitaux avec filtrage par devise et centre de coûts.',
          imageUrl:
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
          aspect: 'wide',
        },
      ],
      testimonial: {
        quote: isEn
          ? 'ALT-code delivered a platform that stands toe-to-toe with the financial leaders of Wall Street and Silicon Valley.'
          : 'ALT-code a livré une plateforme qui rivalise sans rougir avec les géants de Wall Street et de la Silicon Valley.',
        author: 'Seydou Touré',
        role: isEn ? 'CEO & Co-Founder, DenKash' : 'CEO & Co-Fondateur, DenKash',
      },
    },
    {
      id: 'ecocity',
      slug: 'ecocity',
      title: 'EcoCity',
      subtitle: isEn
        ? 'Smart Urban Logistics & Municipal Dashboard'
        : 'Smart Urban Logistics & Municipal Dashboard',
      category: isEn ? 'Smart Urban Platform' : 'Plateforme Urbaine',
      year: '2024',
      client: 'EcoCity Urban Technologies',
      featured: false,
      shortDescription: isEn
        ? 'A real-time urban monitoring platform enabling metropolises to orchestrate waste collection and municipal energy efficiency.'
        : 'Un système de supervision urbaine en temps réel permettant aux métropoles de superviser la collecte de déchets et l’optimisation énergétique des quartiers.',
      description: isEn
        ? 'EcoCity connects thousands of urban IoT sensors to a central operations console. Municipal dispatchers visualize flows, anticipate bottlenecks, and reduce the carbon footprint of municipal operations.'
        : 'EcoCity connecte des milliers de capteurs IoT disséminés dans la ville à une console centrale de pilotage. Les opérateurs municipaux visualisent les flux, anticipent les congestions et diminuent l’empreinte carbone des opérations de voirie.',
      coverImage:
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop',
      coverAccentColor: '#06B6D4',
      technologies: ['React', 'Mapbox GL', 'Node.js', 'TimescaleDB', 'Tailwind CSS', 'MQTT', 'Docker'],
      websiteUrl: 'https://ecocity-smart.io',
      githubUrl: 'https://github.com/alt-code-studio/ecocity-dashboard',
      challenge: isEn
        ? 'Visualizing over 15,000 real-time telemetry nodes on an interactive map updating at 5Hz without dropping browser framerates.'
        : 'Afficher en temps réel sur une carte interactive plus de 15 000 points de données télémétriques avec mise à jour continue à 5Hz sans faire chuter le framerate du navigateur.',
      approach: isEn
        ? 'Deploying WebGL shaders via Mapbox GL, client-side clustering in dedicated Web Workers, and binary packet compression over WebSockets.'
        : 'Exploitation de shaders WebGL via Mapbox GL, clustering côté client optimisé dans des Web Workers dédiés, et compression binaire des paquets de télémétrie via WebSocket.',
      solution: isEn
        ? 'Municipal operations console with interactive thermal maps, eco-routing for municipal fleet vehicles, and automated predictive maintenance dispatching.'
        : 'Console d’exploitation urbaine avec carte thermographique interactive, calcul d’itinéraires éco-responsables pour les flottes de véhicules et déclenchement automatisé d’alertes de maintenance.',
      keyFeatures: isEn
        ? [
            '3D map rendering with GPU acceleration for 15k+ connected nodes',
            'Eco-routing optimizer minimizing carbon emissions based on live traffic',
            'Automated threshold alerts with emergency dispatch geolocation',
            'Predictive simulation module for long-range municipal urban planning',
          ]
        : [
            'Visualisation cartographique 3D avec rendu GPU de 15k+ nœuds connectés',
            'Calculateur de tournées à empreinte carbone minimale basé sur le trafic réel',
            'Système d’alertes de débordement et de pannes avec géolocalisation d’urgence',
            'Module de simulation prédictive pour la planification urbaine à long terme',
          ],
      results: isEn
        ? [
            { value: '-28%', label: 'Fuel Consumption', subtext: 'measured across municipal partner fleets' },
            { value: '60 FPS', label: 'Map Rendering', subtext: 'with over 15,000 active nodes' },
            { value: '3 Cities', label: 'Pilot Deployments', subtext: 'in 24/7 continuous operation' },
          ]
        : [
            { value: '-28%', label: 'Consommation carburant', subtext: 'constatée sur les flottes partenaires' },
            { value: '60 FPS', label: 'Rendu cartographique', subtext: 'même avec 15 000 nœuds actifs' },
            { value: '3 Villes', label: 'Déploiements pilotes', subtext: 'en exploitation continue' },
          ],
      gallery: [
        {
          type: 'interface',
          title: isEn ? 'Global Map Supervision' : 'Supervision cartographique globale',
          caption: isEn
            ? 'Vector heatmap of container fill rates and municipal sensor network status.'
            : 'Heatmap vectorielle des taux de remplissage des bennes et statut des réseaux de capteurs.',
          imageUrl:
            'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?q=80&w=1200&auto=format&fit=crop',
          aspect: 'wide',
        },
      ],
      testimonial: {
        quote: isEn
          ? 'Thanks to the precision of the interface designed by ALT-code, our operations dispatchers save critical hours every single day.'
          : 'Grâce à la précision de l’interface conçue par ALT-code, nos équipes de supervision ont gagné un temps précieux chaque jour.',
        author: 'Marie N’Guessan',
        role: isEn ? 'Smart City Operations Director' : 'Directrice des Opérations Smart City',
      },
    },
    {
      id: 'hotel-hudson',
      slug: 'hotel-hudson',
      title: 'Hôtel Hudson',
      subtitle: isEn
        ? 'Luxury Hospitality & Bespoke Booking Experience'
        : 'Luxury Hospitality & Bespoke Booking Experience',
      category: isEn ? 'Luxury Hospitality' : 'Hôtellerie de Luxe',
      year: '2024',
      client: 'The Hudson Hotel Collection',
      featured: false,
      shortDescription: isEn
        ? 'An editorial brand experience and bespoke reservation engine for a 5-star boutique establishment in the heart of Manhattan.'
        : 'Une expérience de marque éditoriale et un moteur de réservation sur mesure pour un établissement boutique 5 étoiles au cœur de Manhattan.',
      description: isEn
        ? 'Combining the timeless elegance of luxury hospitality with ultra-fluid reservation engineering, the Hôtel Hudson platform welcomes every visitor as a privileged guest.'
        : 'Alliant l’élégance intemporelle de l’hôtellerie de luxe à une technologie de réservation ultra-fluide, le site d’Hôtel Hudson transforme chaque visiteur en hôte privilégié dès le premier coup d’œil.',
      coverImage:
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600&auto=format&fit=crop',
      coverAccentColor: '#D97706',
      technologies: ['React', 'Next.js', 'Motion', 'Tailwind CSS', 'Stripe Elements', 'Headless CMS'],
      websiteUrl: 'https://hotel-hudson-boutique.example.com',
      githubUrl: 'https://github.com/alt-code-studio/hotel-hudson-web',
      challenge: isEn
        ? 'Standard third-party booking widgets compromised the brand equity with generic forms and a checkout cart abandonment rate exceeding 65%.'
        : 'Les moteurs de réservation tiers standard dégradaient l’image de marque de l’hôtel avec des formulaires impersonnels et un taux d’abandon de panier supérieur à 65%.',
      approach: isEn
        ? 'Engineering a seamless reservation journey embedded directly into the visual exploration of suites and amenities with cinematic transitions.'
        : 'Création d’un parcours de réservation sans rupture, intégré directement dans l’expérience de navigation visuelle des suites et services avec transitions cinématiques entre découverte et paiement.',
      solution: isEn
        ? 'Full-viewport editorial experience with interactive virtual walk-throughs, smooth real-time availability calendar, bespoke concierge selections, and one-tap checkout.'
        : 'Site éditorial full-viewport avec visites virtuelles interactives, calendrier de disponibilité temps réel fluide, options de conciergerie personnalisables et tunnel de paiement ultra-rapide via Apple Pay et Google Pay.',
      keyFeatures: isEn
        ? [
            'Seamless 3-step reservation flow with live dynamic yield pricing',
            'Full-screen immersive navigation with soft typographic transitions',
            'Digital concierge module for bespoke guest requests',
            'Instant multi-language and multi-currency switching',
          ]
        : [
            'Tunnel de réservation intégré en 3 étapes avec tarification dynamique en direct',
            'Navigation immersive plein écran avec transitions typographiques douces',
            'Module de conciergerie digitale pour la sélection de services sur mesure',
            'Support multi-langues et multi-devises instantané sans rechargement de page',
          ],
      results: isEn
        ? [
            { value: '+42%', label: 'Direct Bookings', subtext: 'bypassing costly OTA commissions' },
            { value: '1.4s', label: 'Page Load Speed', subtext: 'with ultra-HD WebP optimized assets' },
            { value: '98%', label: 'Positive Rating', subtext: 'on digital reservation experience' },
          ]
        : [
            { value: '+42%', label: 'Réservations directes', subtext: 'évitant les commissions OTA' },
            { value: '1.4s', label: 'Temps de chargement', subtext: 'visuels ultra-HD optimisés WebP' },
            { value: '98%', label: 'Avis positifs', subtext: 'sur le parcours client digital' },
          ],
      gallery: [
        {
          type: 'interface',
          title: isEn ? 'Immersive Suite Selection' : 'Sélection immersive des suites',
          caption: isEn
            ? 'Full-screen photographic presentation with detailed architectural specs and 360° views.'
            : 'Mise en scène photographique plein écran avec fiche technique détaillée et vue 360°.',
          imageUrl:
            'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop',
          aspect: 'wide',
        },
      ],
      testimonial: {
        quote: isEn
          ? 'ALT-code captured the exclusive essence of our boutique hotel while engineering a remarkably effective booking engine.'
          : 'ALT-code a su capturer l’esprit exclusif de notre maison tout en créant une machine de réservation redoutablement efficace.',
        author: 'Edward Vance',
        role: isEn ? 'General Manager, The Hudson Collection' : 'Directeur Général, The Hudson Collection',
      },
    },
  ];
};

export const PROJECTS: Project[] = getProjects('fr');
