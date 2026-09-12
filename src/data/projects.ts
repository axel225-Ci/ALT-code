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
      status: 'in_progress',
      statusLabel: isEn ? 'In Progress' : 'Projet en cours',
      technologies: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'WebSockets', 'Redis'],
      websiteUrl: 'https://aged-whvj.onrender.com/',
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
      status: 'in_progress',
      statusLabel: isEn ? 'In Progress' : 'Projet en cours',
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
      id: 'maison-elea',
      slug: 'maison-elea',
      title: 'Maison Éléa',
      subtitle: isEn
        ? 'High-End Fashion & Lifestyle E-Commerce Flagship'
        : 'Maison de Mode, Maroquinerie & Art de Vivre',
      category: isEn ? 'Luxury E-Commerce' : 'E-Commerce & Mode',
      year: '2025',
      client: 'Maison Éléa',
      featured: true,
      shortDescription: isEn
        ? 'An editorial digital flagship store merging high-fashion aesthetics, fluid lookbook browsing, and instant checkout.'
        : 'Une boutique en ligne éditoriale combinant esthétique haute couture, navigation lookbook immersive et commande instantanée.',
      description: isEn
        ? 'Conceived as a digital haute-couture boutique, Maison Éléa translates physical boutique intimacy into a fast, sensory online shopping journey with curated collections and bespoke packaging experiences.'
        : 'Conçue comme un salon de haute couture digital, la plateforme Maison Éléa transpose l’intimité et le raffinement des ateliers de créateurs dans un parcours d’achat numérique d’une fluidité remarquable.',
      coverImage:
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop',
      coverAccentColor: '#C5A880',
      status: 'completed',
      statusLabel: isEn ? 'Completed' : 'Terminé',
      technologies: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Stripe', 'Framer Motion', 'Vercel'],
      websiteUrl: 'https://maisonelea-8jsasraks-axel225-cis-projects.vercel.app/',
      githubUrl: 'https://github.com/axel225-Ci/maison-elea',
      challenge: isEn
        ? 'Translating subtle tactile textile qualities, artisan textures, and brand prestige onto mobile screens without sluggish load times or high bounce rates.'
        : 'Transposer la sensualité des matières, le travail artisanal et l’exclusivité d’une maison de mode sur mobile sans temps de chargement excessifs ni friction d’achat.',
      approach: isEn
        ? 'Editorial typography pairing, responsive modular grid layouts, instant lookbook quick-views, and sub-second page transitions powered by modern micro-animations.'
        : 'Harmonie typographique éditoriale, grilles modulaires réactives, découverte rapide des silhouettes et micro-transitions sub-seconde guidant l’acheteur vers la conversion.',
      solution: isEn
        ? 'Full-viewport digital storefront featuring dynamic currency conversion, interactive 360° product showcases, wishlists, and seamless one-click checkout.'
        : 'Vitrine numérique plein écran avec conversion de devises, visualiseur interactif de pièces exclusives, gestion de wishlist personnalisée et panier express avec paiement sécurisé.',
      keyFeatures: isEn
        ? [
            'Editorial lookbook with interactive shoppable hotspots',
            'Instant mobile-first checkout with Apple Pay & international credit cards',
            'Curated product storytelling with high-resolution texture zoom',
            'Real-time inventory synchronization and VIP private access drops',
          ]
        : [
            'Lookbook éditorial avec points d’achat interactifs (shoppable tags)',
            'Tunnel de commande express optimisé mobile avec Apple Pay & cartes bancaires',
            'Fiches produits immersives avec zoom haute définition sur les finitions',
            'Synchronisation des stocks en temps réel et accès privilégié aux collections capsules',
          ],
      results: isEn
        ? [
            { value: '+140%', label: 'Mobile Conversion Rate', subtext: 'compared to legacy catalog' },
            { value: '0.8s', label: 'Average Page Load Time', subtext: 'optimized assets & next-gen caching' },
            { value: '98.5%', label: 'Customer Satisfaction Score', subtext: 'on checkout & ordering UX' },
          ]
        : [
            { value: '+140%', label: 'Taux de conversion mobile', subtext: 'par rapport au catalogue précédent' },
            { value: '0.8s', label: 'Temps de chargement moyen', subtext: 'assets optimisés et cache nouvelle génération' },
            { value: '98.5%', label: 'Satisfaction client', subtext: 'sur le parcours d’achat et la navigation' },
          ],
      gallery: [
        {
          type: 'interface',
          title: isEn ? 'Editorial Collection Showcase' : 'Vitrine de Collection Éditoriale',
          caption: isEn
            ? 'Curated lookbook layout highlighting seasonal runway pieces and artisanal craftsmanship.'
            : 'Mise en page lookbook mettant en lumière les pièces de saison et l’artisanat d’exception.',
          imageUrl:
            'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop',
          aspect: 'wide',
        },
        {
          type: 'interface',
          title: isEn ? 'Mobile Fluid Checkout' : 'Parcours d’Achat Mobile Fluide',
          caption: isEn
            ? 'Frictionless one-tap ordering flow with transparent delivery calculation and gift options.'
            : 'Tunnel de commande en un clic avec calcul transparent de la livraison et options cadeau.',
          imageUrl:
            'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200&auto=format&fit=crop',
          aspect: 'wide',
        },
      ],
      testimonial: {
        quote: isEn
          ? 'ALT-code captured the exact quintessence of our brand: minimalist elegance, uncompromising performance, and an effortless purchasing flow.'
          : 'ALT-code a su capturer la quintessence de notre maison : une élégance minimaliste, une rapidité sans compromis et une expérience d’achat sans effort.',
        author: 'Éléa de Saint-Germain',
        role: isEn ? 'Founder & Creative Director, Maison Éléa' : 'Fondatrice & Directrice Artistique, Maison Éléa',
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
      status: 'completed',
      statusLabel: isEn ? 'Completed' : 'Terminé',
      technologies: ['React', 'Mapbox GL', 'Node.js', 'TimescaleDB', 'Tailwind CSS', 'MQTT', 'Docker'],
      websiteUrl: 'https://eco-city-manager.vercel.app/',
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
      status: 'completed',
      statusLabel: isEn ? 'Completed' : 'Terminé',
      technologies: ['React', 'Next.js', 'Motion', 'Tailwind CSS', 'Stripe Elements', 'Headless CMS'],
      websiteUrl: 'https://axel225-ci.github.io/H-tel-hudson/',
      githubUrl: 'https://github.com/axel225-Ci/H-tel-hudson',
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
