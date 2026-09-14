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
            { value: '0 FCFA', label: 'Hosting Costs', subtext: 'leveraging GitHub Pages' },
          ]
        : [
            { value: '100%', label: 'Réservations directes', subtext: 'via conciergerie WhatsApp' },
            { value: '100/100', label: 'Performance', subtext: 'score Lighthouse statique' },
            { value: '0 FCFA', label: 'Coût d’infrastructure', subtext: 'optimisation GitHub Pages' },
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
      id: 'aura',
      slug: 'aura',
      title: 'AURA',
      subtitle: isEn
        ? 'Théâtre Culinaire & Haute Gastronomie Ivoirienne • Abidjan'
        : 'Théâtre Culinaire & Haute Gastronomie Ivoirienne • Abidjan',
      category: isEn ? 'Culinary Arts & Fine Dining' : 'Haute Gastronomie & Théâtre Sensoriel',
      year: '2025',
      client: 'AURA Théâtre Culinaire (Cocody, Abidjan)',
      featured: true,
      shortDescription: isEn
        ? 'An avant-garde culinary theater and sensory fine dining platform celebrating elevated Ivorian terroir, interactive multi-act menus, and acoustic dining atmospheres in Abidjan.'
        : 'Une plateforme d’avant-garde de théâtre culinaire et haute gastronomie ivoirienne célébrant la noblesse du terroir, des menus dégustation en mouvements théâtraux et une ambiance sonore intimiste à Abidjan.',
      description: isEn
        ? 'Under the motto "Union, Discipline, Travail", AURA elevates West African gastronomy into sensory performance art. Guided by Chef Kouassi Yao and Sommelier Bakary Touré, the digital platform immerses guests into theatrical culinary acts, interactive table settings, refined cellar pairings, and bespoke reservations on the Baie de Cocody.'
        : 'Placée sous la devise républicaine "Union, Discipline, Travail", AURA hisse la gastronomie ivoirienne au rang de performance théâtrale et sensorielle. Orchestrée par le Chef Kouassi Yao et le Chef Sommelier Bakary Touré, l’expérience numérique plonge chaque visiteur au cœur des terroirs d’Ivoire, des rituels de service en 7 temps, d’un soundscape acoustique et de réservations exclusives à Cocody.',
      coverImage: '/projects/aura.png',
      coverAccentColor: '#D4AF37',
      status: 'completed',
      statusLabel: isEn ? 'Completed' : 'Terminé',
      technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vercel Edge', 'Web Audio API', 'Motion'],
      websiteUrl: 'https://aura-eta-teal.vercel.app/',
      githubUrl: 'https://github.com/axel225-Ci',
      challenge: isEn
        ? 'Transposing the multi-sensory physical atmosphere of an avant-garde culinary theater in Abidjan—combining acoustics, visual choreography, and culinary heritage—into a seamless digital web experience.'
        : 'Transposer l’émotion physique et multi-sensorielle d’un théâtre culinaire d’avant-garde à Abidjan — alliant acoustique de salle, chorégraphie des brigades et noblesse des produits du terroir — dans une interface web raffinée.',
      approach: isEn
        ? 'Editorial high-contrast design pairing Cormorant Garamond display typography with warm obsidian tones, interactive table dressing, ambient soundscape integration, and cinematic degustation sequences.'
        : 'Direction artistique éditoriale mêlant typographie Cormorant Garamond, reflets dorés #D4AF37 sur fond obsidienne, habillage interactif des tables d’argile d’Abengourou, soundscape audio immersif et mise en scène des 7 actes culinaires.',
      solution: isEn
        ? 'A high-performance modern web application deployed on Vercel featuring dish storytelling (Kédjénou au Canari Sacré, Garba Royal, Sauce Graine d’Or), cellar curation, soundscape controls, and instant evening reservation system.'
        : 'Une application web moderne haute performance déployée sur Vercel intégrant la narration poétique des créations (Kédjénou au Canari Sacré, Garba Royal, Sauce Graine d’Or), la sélection des nectars du Sommelier, l’ambiance sonore de salle et un module de réservation en ligne pour 8 à 12 couverts exclusifs.',
      keyFeatures: isEn
        ? [
            '🎭 Theatrical 5-act narrative experience ("Akwaba à la Table d’AURA")',
            'Interactive Table Dressing simulator with Abengourou black clay & Baoulé textiles',
            'Integrated restaurant acoustic soundscape (ambient jazz, murmurs, glassware)',
            'Bespoke evening reservation engine for exclusive Chef’s counter tables',
          ]
        : [
            '🎭 Expérience théâtrale en 5 actes sensoriels ("Akwaba à la Table d’AURA")',
            'Simulateur de dressage de table : Argile noire d’Abengourou & pagne Baoulé',
            'Ambiance sonore immersive intégrée (Jazz délicat, tintement de calices et murmures)',
            'Système de réservation pour tables exclusives face au Chef Kouassi Yao',
          ],
      results: isEn
        ? [
            { value: '100%', label: 'Terroirs d’Ivoire', subtext: 'Sourcing éthique & traçabilité' },
            { value: '0.4s', label: 'Vercel Edge Speed', subtext: 'Sub-second fluid transitions' },
            { value: '8 Couverts', label: 'Comptoir d’Élite', subtext: 'Expérience intimiste exclusive' },
          ]
        : [
            { value: '100%', label: 'Terroirs d’Ivoire', subtext: 'Sourcing éthique & traçabilité' },
            { value: '0.4s', label: 'Vitesse Edge Vercel', subtext: 'Chargement et animations fluides' },
            { value: '8 Couverts', label: 'Comptoir d’Élite', subtext: 'Expérience intimiste exclusive' },
          ],
      gallery: [
        {
          type: 'interface',
          title: isEn ? 'AURA Culinary Theater Experience' : 'Vitrine du Théâtre Culinaire AURA',
          caption: isEn
            ? 'Editorial web experience for the Michelin-caliber Ivorian restaurant in Cocody, Abidjan.'
            : 'Expérience web éditoriale pour la table gastronomique d’Abidjan, avec soundscape et rituels de dégustation.',
          imageUrl: '/projects/aura.png',
          aspect: 'wide',
        },
      ],
      testimonial: {
        quote: isEn
          ? 'AURA bridges the ancestral culinary heritage of Côte d’Ivoire with world-class fine dining engineering. The website delivers that goosebump moment before guests even step inside.'
          : 'AURA réconcilie l’âme nourricière ancestrale de la Côte d’Ivoire avec les sommets de la gastronomie mondiale. L’expérience web procure ce frisson d’exception avant même que l’hôte ne franchisse le seuil.',
        author: 'Chef Kouassi Yao',
        role: isEn ? 'Chef & Founder, AURA Théâtre Culinaire Abidjan' : 'Chef Fondateur, AURA Théâtre Culinaire Cocody',
      },
    },
  ];
};

export const PROJECTS: Project[] = getProjects('fr');
