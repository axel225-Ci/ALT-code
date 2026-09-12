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
        ? 'Excellence Académique à Domicile • Adaptive Tutoring'
        : 'Excellence Académique à Domicile • Tutorat & Soutien Scolaire',
      category: isEn ? 'Education Platform' : 'Plateforme Éducative',
      year: '2025',
      client: 'AGED (Côte d’Ivoire)',
      featured: true,
      shortDescription: isEn
        ? 'A high-impact educational platform connecting students with qualified home tutors across Abidjan, featuring personalized level tracking and real-time subject scheduling.'
        : 'Une plateforme éducative de référence reliant élèves et professeurs particuliers qualifiés à Abidjan, avec suivi personnalisé, sélection par commune et évaluation adaptative.',
      description: isEn
        ? 'Designed to eliminate friction in academic excellence in Abidjan, the AGED web platform combines high-performance cloud architecture, interactive course catalog, and direct tutor matching by commune and academic level.'
        : 'Conçue pour garantir l’excellence académique à Abidjan, la plateforme web AGED associe une architecture cloud haute performance, un catalogue d’enseignants certifiés, et une mise en relation fluide par commune et niveau scolaire.',
      coverImage: '/projects/aged.png',
      coverAccentColor: '#0066FF',
      status: 'in_progress',
      statusLabel: isEn ? 'In Progress' : 'Projet en cours',
      technologies: ['PHP', 'Laravel', 'Tailwind CSS', 'MySQL', 'JavaScript', 'Render Cloud'],
      websiteUrl: 'https://aged-whvj.onrender.com/',
      githubUrl: 'https://github.com/alt-code-studio/aged-platform',
      challenge: isEn
        ? 'Managing fast tutor discovery and matching across diverse communes in Abidjan with reliable response times on varying mobile connectivity.'
        : 'Organiser la recherche et la mise en relation avec des répétiteurs qualifiés à travers les communes d’Abidjan avec un temps de réponse instantané sur réseaux mobiles.',
      approach: isEn
        ? 'ALT-code engineered an ergonomic multi-criteria search engine (subject, grade, commune), combined with a lightweight responsive UI and automated inquiry management.'
        : 'ALT-code a développé un moteur de recherche multi-critères ergonomique (matière, niveau, commune), couplé à une interface ultra-légère et une gestion automatisée des demandes de soutien.',
      solution: isEn
        ? 'A live full-stack web application featuring tutor profiles, online consultation booking, parent portal, and responsive mobile-first workflows.'
        : 'Une application web complète en ligne avec profils tuteurs détaillés, formulaires de réservation instantanés, espace parents et expérience mobile-first fluide.',
      keyFeatures: isEn
        ? [
            'Instant multi-criteria tutor search by Abidjan commune & grade',
            'Verified academic instructor profiles with verified credentials',
            'Direct consultation & home tutoring request booking system',
            'Mobile-optimized responsive architecture accessible 24/7',
          ]
        : [
            'Recherche instantanée par commune d’Abidjan, niveau et matière',
            'Profils vérifiés d’enseignants et répétiteurs d’excellence',
            'Système de demande de cours et d’évaluation à domicile',
            'Architecture responsive fluide et légère disponible 24h/24',
          ],
      results: isEn
        ? [
            { value: '10+', label: 'Communes d’Abidjan', subtext: 'Couverture géographique' },
            { value: '99.8%', label: 'Disponibilité', subtext: 'Hébergement cloud Render' },
            { value: '<1s', label: 'Temps de réponse', subtext: 'Chargement optimisé' },
          ]
        : [
            { value: '10+', label: 'Communes d’Abidjan', subtext: 'Couverture géographique' },
            { value: '99.8%', label: 'Disponibilité', subtext: 'Hébergement cloud Render' },
            { value: '<1s', label: 'Temps de réponse', subtext: 'Chargement optimisé' },
          ],
      gallery: [
        {
          type: 'interface',
          title: isEn ? 'Homepage & Tutor Search' : 'Accueil & Recherche de Tuteurs',
          caption: isEn
            ? 'Real-time multi-criteria filtering engine by subject, level, and commune.'
            : 'Moteur de filtrage en temps réel par matière, niveau scolaire et commune d’Abidjan.',
          imageUrl: '/projects/aged.png',
          aspect: 'wide',
        },
      ],
      testimonial: {
        quote: isEn
          ? 'The ALT-code team gave our platform a modern, credible, and reassuring presence that parents and tutors across Abidjan truly trust.'
          : 'L’équipe ALT-code a doté notre plateforme d’une présence moderne, rassurante et crédible qui inspire immédiatement confiance aux parents d’élèves.',
        author: 'Direction AGED',
        role: isEn ? 'Leadership, AGED Côte d’Ivoire' : 'Direction, AGED Côte d’Ivoire',
      },
    },
    {
      id: 'hotel-hudson',
      slug: 'hotel-hudson',
      title: 'Hôtel Hudson',
      subtitle: isEn
        ? 'Votre confort au cœur de Yopougon • Hôtellerie de Luxe'
        : 'Votre confort au cœur de Yopougon • Hôtellerie de Luxe',
      category: isEn ? 'Luxury Hospitality' : 'Hôtellerie de Luxe',
      year: '2025',
      client: 'Hôtel Hudson (Yopougon Maroc, Abidjan)',
      featured: true,
      shortDescription: isEn
        ? 'An editorial showcase and booking website for Hôtel Hudson, located in Yopougon Maroc (Abidjan), highlighting suites, restaurant dining, and direct WhatsApp reservations.'
        : 'Une vitrine éditoriale et un système de réservation pour l’Hôtel Hudson situé à Yopougon Maroc (Abidjan), valorisant les chambres, la gastronomie et la réservation directe WhatsApp.',
      description: isEn
        ? 'Combining contemporary hospitality elegance with seamless direct booking, the Hôtel Hudson website welcomes guests into a refined environment in the heart of Yopougon Maroc with interactive suite galleries and instant messaging booking.'
        : 'Alliant raffinement hôtelier contemporain et fluidité de réservation directe, le site officiel de l’Hôtel Hudson plonge les visiteurs dans un cadre chaleureux au cœur de Yopougon Maroc avec galeries de chambres et réservation directe via WhatsApp.',
      coverImage: '/projects/hotel-hudson.png',
      coverAccentColor: '#D97706',
      status: 'completed',
      statusLabel: isEn ? 'Completed' : 'Terminé',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages', 'Responsive Design', 'WhatsApp API'],
      websiteUrl: 'https://axel225-ci.github.io/H-tel-hudson/',
      githubUrl: 'https://github.com/axel225-Ci/H-tel-hudson',
      challenge: isEn
        ? 'Creating a high-end luxury hospitality feel that reflects the true comfort of the establishment while streamlining reservations directly for Abidjan clients.'
        : 'Créer une image de marque haut de gamme fidèle au standing de l’établissement tout en simplifiant la réservation directe pour la clientèle abidjanaise.',
      approach: isEn
        ? 'A theatrical hero sequence with rich imagery, interactive room previews, dedicated culinary section, and one-click WhatsApp concierge messaging.'
        : 'Séquence d’accueil théâtrale avec visuels immersifs, présentation des chambres et suites, espace gastronomique et conciergerie WhatsApp en un clic.',
      solution: isEn
        ? 'A responsive, high-performance static website deployed on GitHub Pages with instant mobile navigation and zero load latency.'
        : 'Un site web statique haute performance hébergé sur GitHub Pages, doté d’une ergonomie mobile irréprochable et d’un temps de chargement ultra-rapide.',
      keyFeatures: isEn
        ? [
            'Theatrical cinematic hero sequence highlighting hotel facade and suites',
            'Interactive room and suite catalog with clear rate transparency',
            'Direct WhatsApp booking button connected to hotel front desk',
            'Integrated restaurant & culinary bar preview',
          ]
        : [
            'Séquence cinématique de bienvenue valorisant le cadre et la façade',
            'Catalogue interactif des chambres et suites avec tarifs transparents',
            'Bouton de réservation WhatsApp instantané relié à la réception',
            'Galerie de restauration et services de l’établissement',
          ],
      results: isEn
        ? [
            { value: '100%', label: 'Direct Bookings', subtext: 'via WhatsApp integration' },
            { value: '100/100', label: 'Performance', subtext: 'Lighthouse static build' },
            { value: '0€', label: 'Hosting Costs', subtext: 'leveraging GitHub Pages' },
          ]
        : [
            { value: '100%', label: 'Réservations directes', subtext: 'via conciergerie WhatsApp' },
            { value: '100/100', label: 'Performance', subtext: 'score Lighthouse statique' },
            { value: '0€', label: 'Coût d’infrastructure', subtext: 'optimisation GitHub Pages' },
          ],
      gallery: [
        {
          type: 'interface',
          title: isEn ? 'Hotel Homepage & Hero Banner' : 'Accueil & Bannière Hôtel Hudson',
          caption: isEn
            ? 'Cinematic presentation of Hôtel Hudson in Yopougon Maroc.'
            : 'Présentation cinématique de l’Hôtel Hudson à Yopougon Maroc.',
          imageUrl: '/projects/hotel-hudson.png',
          aspect: 'wide',
        },
      ],
      testimonial: {
        quote: isEn
          ? 'ALT-code designed a website that captures our vision of comfort and elegance, making direct client bookings so simple.'
          : 'ALT-code a créé un site qui reflète parfaitement notre standing et facilite énormément les réservations directes de nos hôtes.',
        author: 'Direction Hôtel Hudson',
        role: isEn ? 'Management, Hôtel Hudson Yopougon' : 'Direction, Hôtel Hudson Yopougon',
      },
    },
    {
      id: 'maison-elea',
      slug: 'maison-elea',
      title: 'Maison Éléa',
      subtitle: isEn
        ? 'Hôtel de Luxe & Sérénité Lagunaire • Abidjan'
        : 'Hôtel de Luxe & Sérénité Lagunaire • Abidjan',
      category: isEn ? 'Luxury Hospitality' : 'Hôtellerie de Luxe',
      year: '2025',
      client: 'Maison Éléa (Abidjan)',
      featured: true,
      shortDescription: isEn
        ? 'An exceptional boutique hotel digital experience in Abidjan, celebrating architectural suites, gastronomic dining, wellness spa, and lagoon tranquility.'
        : 'Une expérience hôtelière d’exception à Abidjan, mettant en valeur des chambres et suites d’architecte, restaurant gastronomique, spa de bien-être et sérénité lagunaire.',
      description: isEn
        ? 'Maison Éléa is an exclusive luxury hotel destination in Abidjan. The digital platform translates architectural refinement, bespoke hospitality, and wellness experiences into an immersive web presence.'
        : 'Maison Éléa incarne l’hôtellerie d’exception à Abidjan. La plateforme web traduit le raffinement architectural, le sens du détail et l’art de vivre ivoirien dans un parcours numérique intimiste et fluide.',
      coverImage: '/projects/maison-elea.png',
      coverAccentColor: '#C5A880',
      status: 'completed',
      statusLabel: isEn ? 'Completed' : 'Terminé',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel', 'Framer Motion'],
      websiteUrl: 'https://maisonelea.vercel.app',
      githubUrl: 'https://github.com/axel225-Ci/maison-elea',
      challenge: isEn
        ? 'Conveying the bespoke architectural serenity, artisanal textures, and prestige of an Abidjan luxury hotel in a fast, fluid mobile web experience.'
        : 'Transposer la sérénité lagunaire, l’architecture épurée et le prestige d’un hôtel de luxe abidjanais dans une expérience web mobile d’une fluidité absolue.',
      approach: isEn
        ? 'Refined editorial typography (Cormorant Garamond + Plus Jakarta Sans), warm organic color palette, and bespoke room visual discovery.'
        : 'Typographie éditoriale d’exception (Cormorant Garamond et Plus Jakarta Sans), palette minérale chaleureuse et mise en scène immersive des suites.',
      solution: isEn
        ? 'A modern web application deployed on Vercel featuring room walk-throughs, spa & dining discovery, and seamless reservation inquiries.'
        : 'Une application web moderne déployée sur Vercel avec exploration des chambres, découverte du spa et de la gastronomie, et prise de contact fluide.',
      keyFeatures: isEn
        ? [
            'Bespoke architectural suites presentation with high-res photography',
            'Gastronomic dining & lagoon lounge menu showcases',
            'Wellness spa sanctuary and relaxation packages catalog',
            'Fast modern single-page experience with sub-second page loads',
          ]
        : [
            'Présentation d’architecte des chambres et suites d’exception',
            'Vitrine du restaurant gastronomique et du lounge en bord de lagune',
            'Catalogue des soins et rituels bien-être du spa',
            'Navigation single-page ultra-rapide avec temps de chargement inférieur à la seconde',
          ],
      results: isEn
        ? [
            { value: '0.6s', label: 'Temps de chargement', subtext: 'Optimisation Vercel Edge' },
            { value: '100%', label: 'Design Responsive', subtext: 'Mobile, tablette et desktop' },
            { value: '5★', label: 'Standing de marque', subtext: 'Expérience d’exception' },
          ]
        : [
            { value: '0.6s', label: 'Temps de chargement', subtext: 'Optimisation Vercel Edge' },
            { value: '100%', label: 'Design Responsive', subtext: 'Mobile, tablette et desktop' },
            { value: '5★', label: 'Standing de marque', subtext: 'Expérience d’exception' },
          ],
      gallery: [
        {
          type: 'interface',
          title: isEn ? 'Maison Éléa Homepage' : 'Accueil Maison Éléa',
          caption: isEn
            ? 'Editorial luxury hotel landing page featuring lagoon serenity and architecture.'
            : 'Page d’accueil éditoriale valorisant la sérénité lagunaire et les suites d’architecte.',
          imageUrl: '/projects/maison-elea.png',
          aspect: 'wide',
        },
      ],
      testimonial: {
        quote: isEn
          ? 'ALT-code captured the exact soul of Maison Éléa: serenity, timeless luxury, and an effortless guest experience.'
          : 'ALT-code a su capturer l’âme exacte de Maison Éléa : une sérénité lumineuse, un luxe intemporel et une élégance sans artifice.',
        author: 'Direction Maison Éléa',
        role: isEn ? 'Direction, Maison Éléa Abidjan' : 'Direction, Maison Éléa Abidjan',
      },
    },
    {
      id: 'nouchimind',
      slug: 'nouchimind',
      title: 'NouchiMind',
      subtitle: isEn
        ? 'Application Mobile Dart / Flutter & Quiz Culturel Ivoirien'
        : 'Application Mobile Dart / Flutter & Quiz Culturel Ivoirien',
      category: isEn ? 'Mobile App (Dart / Flutter)' : 'Application Mobile (Dart / Flutter)',
      year: '2025',
      client: 'NouchiMind (Projet Android / Dart)',
      featured: true,
      shortDescription: isEn
        ? 'A native mobile application in Dart & Flutter celebrating Ivorian slang (Nouchi) with daily challenges, jokers, XP levels, and cultural trivia.'
        : 'Une application mobile native en Dart & Flutter célébrant l’argot ivoirien (le Nouchi) avec défi du jour, jokers interactifs, progression XP et quiz culturel.',
      description: isEn
        ? 'NouchiMind is a complete Flutter / Dart mobile application crafted for Android. It gamifies the learning and celebration of Ivorian street slang and heritage through timed quiz challenges, coin rewards, audio hints, and local leaderboard mechanics.'
        : 'NouchiMind est une application mobile complète développée en Dart et Flutter, prête pour Android Studio. Elle dynamise l’apprentissage et la célébration du Nouchi et du patrimoine ivoirien à travers des quiz chronométrés, des jokers 50/50, des pièces dorées et des récompenses quotidiennes.',
      coverImage: '/projects/nouchimind.svg',
      coverAccentColor: '#FF8C42',
      status: 'in_progress',
      statusLabel: isEn ? 'In Progress' : 'Projet en cours',
      technologies: ['Dart', 'Flutter', 'Android Studio', 'Provider', 'SharedPreferences', 'Google Fonts'],
      websiteUrl: 'https://github.com/axel225-Ci/Nouchimind-Android',
      githubUrl: 'https://github.com/axel225-Ci/Nouchimind-Android',
      challenge: isEn
        ? 'Structuring a rich, living oral vocabulary with multiple cultural categories into a playful and high-performance native Android application in Dart.'
        : 'Structurer le vocabulaire oral vivant du Nouchi et le patrimoine culturel ivoirien dans une application native Android en Dart performante, ludique et addictive.',
      approach: isEn
        ? 'Full architecture in Dart & Flutter with Provider state management, responsive dark/light themes, 30s countdown timers, and local persistent storage.'
        : 'Architecture complète en Dart & Flutter avec gestion d’état Provider, thèmes clair et sombre, timer de 30 secondes par question et persistance SharedPreferences.',
      solution: isEn
        ? 'A fully functional open-source codebase on GitHub with questions bank, jokers (50:50, clue, skip), daily challenge streak, and shop system.'
        : 'Une base de code complète sur GitHub avec banque de questions culturelles (Nouchi, Gastronomie, Musique, Football), 3 jokers fonctionnels et boutique de jokers.',
      keyFeatures: isEn
        ? [
            '🇨🇮 Daily Challenge: "Es-tu un vrai Mogoy de Babi ?"',
            'Full Flutter codebase written in pure Dart for Android Studio',
            'Functional Jokers: 50/50, Explanatory Hint, and Question Skip',
            'Progression system with levels, XP milestones, and daily gift rewards',
          ]
        : [
            '🇨🇮 Défi du jour : "Es-tu un vrai Mogoy de Babi ?"',
            'Code source Flutter 100% en Dart prêt pour Android Studio',
            'Jokers fonctionnels : 50/50, indice explicatif et changement de question',
            'Système de progression : Niveaux, points XP et cadeaux quotidiens',
          ],
      results: isEn
        ? [
            { value: '100%', label: 'Code Dart', subtext: 'Architecture Flutter' },
            { value: '60 FPS', label: 'Fluidité', subtext: 'Rendu natif Android' },
            { value: '4+', label: 'Thèmes Quiz', subtext: 'Nouchi, Culture, Musique, Food' },
          ]
        : [
            { value: '100%', label: 'Code Dart', subtext: 'Architecture Flutter' },
            { value: '60 FPS', label: 'Fluidité', subtext: 'Rendu natif Android' },
            { value: '4+', label: 'Thèmes Quiz', subtext: 'Nouchi, Culture, Musique, Food' },
          ],
      gallery: [
        {
          type: 'interface',
          title: isEn ? 'NouchiMind App Home Screen' : 'Accueil de l’Application NouchiMind',
          caption: isEn
            ? 'Official interface showcasing daily challenge, player stats, and quiz categories.'
            : 'Interface officielle montrant le défi du jour, le profil Mogoy225 et les thèmes de quiz.',
          imageUrl: '/projects/nouchimind.svg',
          aspect: 'wide',
        },
      ],
      testimonial: {
        quote: isEn
          ? 'NouchiMind in Dart & Flutter represents the creative pulse of Abidjan street culture, coded cleanly and natively.'
          : 'NouchiMind en Dart & Flutter capture parfaitement la créativité et l’énergie de la jeunesse abidjanaise, avec un code propre et structuré.',
        author: 'Communauté NouchiMind',
        role: isEn ? 'Projet Open Source' : 'Projet Open Source Android',
      },
    },
  ];
};

export const PROJECTS: Project[] = getProjects('fr');
