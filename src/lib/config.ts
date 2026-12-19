import type { SiteConfig, SkillCategory, Project, Experience, Certification, Language } from '@/types';

export type { Project, SkillCategory, Experience, Certification, Language, SiteConfig };

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'igorrose2003@gmail.com';

export const siteConfig: SiteConfig = {
  name: 'Dylan Igor Yao Mawuenyegan ADIGBLI',
  title: 'Stagiaire Cybersécurité · SOC / Blue Team · Support IT',
  description:
    "Étudiant en Licence 3 Informatique, Réseaux et Télécommunications / Sécurité Informatique à l'ESGIS-Togo (campus Adidogomé), et Lead UNIV-ACAN. Orienté défense des systèmes, analyse réseau, détection des menaces et support IT. Recherche un stage en SOC / Blue Team ou Support IT / Sécurité.",
  email: contactEmail,
  phone1: '+228 71 31 85 99',
  phone2: '+228 79 77 40 10',
  location: 'Lomé, Togo',
  availability: 'À la recherche d’un stage en SOC / Blue Team ou Support IT / Sécurité',
  social: {
    github: 'https://github.com/Igor9944',
    linkedin: 'https://linkedin.com/in/dylan-adigbli',
    email: 'mailto:' + contactEmail,
  },
  hero: {
    name: 'Dylan ADIGBLI',
    animatedTitles: ['Stagiaire Cybersécurité', 'SOC / Blue Team', 'Support IT'],
    description:
      "Étudiant en Licence 3 Informatique à l'ESGIS-Togo et Lead UNIV-ACAN. J’oriente mon parcours vers la défense des systèmes, l’analyse réseau, la détection des menaces et le support IT.",
    avatar: '/images/dylan-adigbli.jpg',
    availability: 'available',
    ctaPrimary: { label: 'Découvrir mon parcours', href: '#about' },
    ctaSecondary: { label: 'Télécharger mon CV', href: '/cv/dylan-adigbli-cv.pdf' },
    ctaTertiary: { label: 'Me contacter', href: '#contact' },
  },
  about: {
    title: 'À propos',
    subtitle: 'Mon parcours professionnel',
    description: [
      "Étudiant en Licence 3 Informatique, Réseaux et Télécommunications / Sécurité Informatique à l'ESGIS-Togo (campus Adidogomé), et Lead UNIV-ACAN. Mon parcours est orienté vers la défense des systèmes, l'analyse réseau, la détection des menaces et le support IT.",
      'J’ai réalisé des projets en Python/FastAPI et Scapy, ainsi qu’en administration Linux/Windows. Je recherche un stage au sein d’une équipe SOC / Blue Team ou en Support IT / Sécurité.',
      "En tant que Lead UNIV-ACAN, je contribue à la coordination des activités de l'Académie Numérique sur le campus et au partage de connaissances autour du numérique et de la cybersécurité.",
    ],
    stats: [
      { label: 'Projets réalisés', value: '7' },
      { label: 'Certifications Cisco', value: '5' },
      { label: 'Domaines de compétence', value: '3' },
      { label: 'Langues parlées', value: '3' },
    ],
    avatar: '/images/dylan-adigbli.jpg',
    education: {
      institution: 'ESGIS-Togo Campus Adidogomé',
      degree: 'Licence 3 Informatique',
      field: 'Réseaux et Télécommunications / Sécurité Informatique',
      period: '2026-2027',
      location: 'Lomé, Togo',
    },
    orientation:
      'Je recherche un stage au sein d’une équipe SOC / Blue Team ou en Support IT / Sécurité, afin de contribuer à la défense des systèmes, à l’analyse réseau et à la détection des menaces.',
    motivations: [
      'Contribuer à la défense des systèmes d’information',
      'Analyser le trafic réseau et détecter les menaces',
      'Apporter un support IT utile aux utilisateurs',
      'Partager les connaissances autour du numérique et de la cybersécurité',
    ],
  },
  skills: {
    description:
      'Mes compétences sont organisées en trois catégories principales. Les niveaux indiqués sont basés sur la pratique réelle, sans pourcentage artificiel.',
    honestyNote:
      "Chaque compétence est évaluée selon mon expérience réelle sur projets. Aucun pourcentage de maîtrise n'est affiché : seuls trois niveaux sont utilisés — Pratique sur projets, Niveau intermédiaire, Notions & apprentissage.",
    categories: [
      {
        id: 'cybersecurity-soc',
        name: 'Cybersécurité & SOC',
        icon: 'shield',
        color: 'var(--accent-primary)',
        description: 'Analyse du trafic réseau, détection de phishing, Threat Intelligence et analyse de logs.',
        skills: [
          {
            name: 'Analyse du trafic réseau',
            level: 'pratique',
            description: 'Scapy, filtres BPF et analyse de paquets',
          },
          {
            name: 'Détection de phishing & Threat Intelligence',
            level: 'intermédiaire',
            description: 'VirusTotal et URLhaus',
          },
          {
            name: 'Analyse de logs',
            level: 'pratique',
            description: 'Lecture et analyse de journaux système et réseau',
          },
          {
            name: 'Nmap',
            level: 'intermédiaire',
            description: 'Exploration et analyse réseau',
          },
          {
            name: 'Réponse aux incidents',
            level: 'notions',
            description: 'Premières étapes d’analyse et de traitement des incidents',
          },
        ],
      },
      {
        id: 'reseaux-systemes',
        name: 'Réseaux, Systèmes & Support IT',
        icon: 'network',
        color: 'var(--accent-secondary)',
        description: 'TCP/IP, administration Linux et Windows Server, et support utilisateur.',
        skills: [
          {
            name: 'Administration Linux & Windows Server',
            level: 'pratique',
            description: 'Administration système et gestion des environnements',
          },
          {
            name: 'TCP/IP',
            level: 'intermédiaire',
            description: 'Fondamentaux des réseaux et protocoles',
          },
          {
            name: 'Support utilisateur',
            level: 'pratique',
            description: 'Assistance et prise en charge des demandes',
          },
          {
            name: 'PowerShell, Bash & SSH',
            level: 'intermédiaire',
            description: 'Outils en ligne de commande et administration',
          },
          {
            name: 'Cisco Packet Tracer',
            level: 'intermédiaire',
            description: 'Simulation de réseaux',
          },
        ],
      },
      {
        id: 'developpement-donnees',
        name: 'Développement & Données',
        icon: 'code',
        color: '#8b5cf6',
        description: 'Développement applicatif, bases de données et outils de collaboration.',
        skills: [
          {
            name: 'Python, FastAPI & Scapy',
            level: 'pratique',
            description: 'Développement d’applications et analyse réseau',
          },
          {
            name: 'JavaScript & TypeScript',
            level: 'intermédiaire',
            description: 'Développement frontend et backend',
          },
          {
            name: 'React & Node.js',
            level: 'pratique',
            description: 'Développement fullstack',
          },
          {
            name: 'PostgreSQL, Supabase & SQL',
            level: 'intermédiaire',
            description: 'Bases de données relationnelles et services Supabase',
          },
          {
            name: 'Docker & Git',
            level: 'intermédiaire',
            description: 'Conteneurisation et gestion de versions',
          },
        ],
      },
    ],
  },
  projects: [
    {
      id: 'togo-shield',
      slug: 'togo-shield',
      name: 'TOGO-SHIELD',
      shortDescription:
        'Plateforme de cybersécurité en production : détection de phishing, analyse de contenus suspects et scoring des risques de 0 à 100.',
      description:
        "TOGO-SHIELD est une plateforme de détection de phishing et d'analyse de contenus suspects, adaptée au contexte africain et togolais. Elle propose un moteur de risque transparent (score de 0 à 100), l'analyse d'URL isolée via VirusTotal et URLhaus, l'OCR des images avec Tesseract, l'extraction de texte depuis PDF, TXT et DOCX, une persistance PostgreSQL, un dashboard de suivi des scans et un bot Telegram (@TOGOShieldBot) pour analyser messages, URLs, images et documents.",
      objective:
        'Détecter le phishing et analyser des contenus suspects grâce au scoring des risques, à la Threat Intelligence et à l’extraction de données depuis des fichiers.',
      technologies: [
        'FastAPI',
        'PostgreSQL',
        'React',
        'Vite',
        'Tesseract OCR',
        'VirusTotal API',
        'URLhaus',
        'Telegram Bot',
        'Python',
        'Tailwind CSS',
      ],
      status: 'production',
      statusLabel: 'En production',
      category: 'cybersecurity',
      githubUrl: 'https://github.com/Igor9944/TOGO-SHIELD',
      demoUrl: 'https://togo-shield.vercel.app',
      screenshots: ['/images/projects/togo-shield-1.svg'],
      featured: true,
      startDate: '2026',
      endDate: undefined,
      highlights: [
        'Moteur de scoring des risques de 0 à 100',
        'Analyse d’URL isolée avec VirusTotal et URLhaus',
        'OCR Tesseract et parsing de PDF, TXT, DOCX et images',
        'Web React/Vite + backend FastAPI + PostgreSQL',
        'Bot Telegram d’analyse multi-formats',
      ],
      challenges: [
        'Intégration de multiples sources de threat intelligence',
        'Gestion des taux de requête vers les APIs externes',
        'Sécurisation des données analysées et de la persistance',
        'Déploiement en production (Render/Vercel)',
      ],
      learnings: [
        'Threat intelligence & enrichissement d’IOC',
        'Architecture backend FastAPI + PostgreSQL',
        'Automatisation d’alertes via Telegram Bot API',
      ],
    },
    {
      id: 'codealpha-sniffer',
      slug: 'codealpha-sniffer',
      name: 'CodeAlpha Basic Network Sniffer',
      shortDescription:
        'Analyseur de paquets réseau en Python et Scapy, réalisé dans le cadre du programme étudiant CodeAlpha.',
      description:
        'Développement d’un analyseur de paquets réseau en Python et Scapy dans le cadre du programme étudiant CodeAlpha (Cyber Security Internship — Task 1). Le projet capture le trafic sur une interface choisie et affiche des résumés lisibles : horodatage, protocole, source/destination, longueur, ports TCP/UDP et requêtes DNS visibles, avec filtres BPF optionnels (--count, tcp, udp, port 53).',
      objective:
        'Pratiquer la capture et l’analyse de paquets réseau et isoler des flux avec des filtres BPF, dans un cadre éthique et autorisé.',
      technologies: ['Python', 'Scapy', 'IPv4', 'IPv6', 'ARP', 'TCP', 'UDP', 'ICMP', 'DNS', 'Filtres BPF'],
      status: 'production',
      statusLabel: 'Terminé (GitHub)',
      category: 'outils',
      githubUrl: 'https://github.com/Igor9944/CodeAlpha_BasicNetworkSniffer',
      demoUrl: undefined,
      screenshots: ['/images/projects/sniffer-1.svg'],
      featured: true,
      startDate: '2026',
      endDate: undefined,
      highlights: [
        'Capture sur interface réseau choisie avec Python et Scapy',
        'Résumés IPv4, IPv6, ARP, TCP, UDP, ICMP et DNS',
        'Ports source/destination et requêtes DNS visibles',
        'Filtres BPF (tcp, udp, port 53) et limite --count',
      ],
      challenges: [
        'Privilèges root/admin requis pour les raw sockets',
        'Lecture robuste des en-têtes de protocoles variés',
        'Sortie claire et limitée en mémoire sur flux continu',
      ],
      learnings: [
        'Programmation réseau bas niveau (socket, struct)',
        'Internes TCP/IP, flags et ports',
        'Scapy comme abstraction réseau puissante',
      ],
    },
    {
      id: 'cybersafe-online',
      slug: 'cybersafe-online',
      name: 'CyberSafe Online',
      shortDescription:
        'Plateforme SaaS citoyenne de lutte contre les fraudes numériques en Afrique de l’Ouest (T-Money, Moov Money au Togo).',
      description:
        'CyberSafe Online est une plateforme SaaS citoyenne conçue pour sensibiliser et protéger les utilisateurs contre les fraudes et arnaques numériques en Afrique de l’Ouest, notamment au Togo (fraudes Mobile Money : T-Money et Moov Money). Développée en TypeScript sous licence MIT, elle combine contenus pédagogiques, outils d’analyse et parcours de protection pensés pour un public non technique.',
      objective:
        'Former et protéger les citoyens face aux fraudes Mobile Money et aux arnaques numériques, avec une interface simple et déployable.',
      technologies: ['TypeScript', 'React', 'SaaS', 'Mobile Money Security', 'Sensibilisation', 'Vercel'],
      status: 'development',
      statusLabel: 'En développement',
      category: 'awareness',
      githubUrl: 'https://github.com/Igor9944/CyberSafe-Online-',
      demoUrl: 'https://cybersafe-online.vercel.app',
      screenshots: ['/images/projects/cybersafe-online-1.jpg'],
      featured: true,
      startDate: '2026',
      endDate: undefined,
      highlights: [
        'Lutte contre les fraudes Mobile Money (T-Money, Moov Money)',
        'Parcours de sensibilisation pour utilisateurs non techniques',
        'Plateforme SaaS déployée sur Vercel',
        'Licence MIT et architecture TypeScript',
      ],
      challenges: [
        'Rendre la cybersécurité accessible à un large public',
        'Adapter les scénarios de fraude au marché ouest-africain',
        'Concilier pédagogie et outils d’analyse',
      ],
      learnings: [
        'Security awareness et design centré utilisateur',
        'Architecture SaaS TypeScript',
        'Déploiement continu sur Vercel',
      ],
    },
    {
      id: 'tradelink-saas',
      slug: 'tradelink-saas',
      name: 'TradeLink SaaS',
      shortDescription:
        'Plateforme SaaS B2B V6.0 : commerce, import-export, logistique, comptabilité et collaboration, avec tests de sécurité.',
      description:
        'TradeLink SaaS (V6.0) est une plateforme B2B couvrant le commerce, l’import-export, la gestion, la logistique, la comptabilité et la collaboration. Frontend React/Vite/TypeScript, backend Node (tsx), persistance Prisma avec PostgreSQL/PGlite et Redis, conteneurs Docker, monitoring Prometheus et i18n. La base de tests inclut des audits de sécurité, de persistance multi-tenant, d’authentification et d’acteurs (entreprises, utilisateurs).',
      objective:
        'Construire un SaaS B2B multi-tenant robuste, testé et observables, de la sécurité d’authentification à la persistance des données.',
      technologies: [
        'TypeScript',
        'React',
        'Vite',
        'Node.js',
        'Prisma',
        'PostgreSQL',
        'Redis',
        'Docker',
        'Prometheus',
        'Vitest',
      ],
      status: 'development',
      statusLabel: 'En développement',
      category: 'développement',
      githubUrl: 'https://github.com/Igor9944/TradeLink-SaaS',
      demoUrl: undefined,
      screenshots: ['/images/projects/tradelink-1.jpg'],
      featured: true,
      startDate: '2026',
      endDate: undefined,
      highlights: [
        'Modules commerce, import-export, logistique et comptabilité',
        'Architecture multi-tenant avec Prisma et PostgreSQL',
        'Suite de tests dédiée : audits sécurité, persistance, acteurs',
        'Docker, Prometheus et gestion i18n',
      ],
      challenges: [
        'Cohérence des données multi-tenant',
        'Sécurisation de l’authentification et des acteurs',
        'Observabilité et déploiement conteneurisé',
      ],
      learnings: [
        'Ingénierie SaaS B2B de bout en bout',
        'Stratégie de tests par lots (security, persistence, actors)',
        'Infrastructure Docker et monitoring',
      ],
    },
    {
      id: 'tradevault-pro',
      slug: 'tradevault-pro',
      name: 'TradeVault PRO',
      shortDescription:
        'Journal de trading professionnel pour traders sérieux et challengers Prop Firm — React, TypeScript et Supabase.',
      description:
        'TradeVault PRO est un journal de trading professionnel destiné aux traders sérieux et aux challengers Prop Firm. Frontend React 18, TypeScript, Vite et Tailwind CSS v4, backend et base de données Supabase (PostgreSQL), emails transactionnels via Resend, déploiement sur Vercel. L’application couvre le journaling des trades, le suivi de performance et la gestion des accès.',
      objective:
        'Offrir un journal de trading complet et fiable, avec authentification, persistance des données et suivi de performance.',
      technologies: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Supabase', 'PostgreSQL', 'Resend', 'Vercel'],
      status: 'production',
      statusLabel: 'En production',
      category: 'développement',
      githubUrl: 'https://github.com/Igor9944/Tradevault',
      demoUrl: 'https://tradevault-silk.vercel.app',
      screenshots: ['/images/projects/tradevault-1.svg'],
      featured: true,
      startDate: '2026',
      endDate: undefined,
      highlights: [
        'Journal de trading et suivi de performance',
        'Authentification et persistance Supabase/PostgreSQL',
        'Notifications email via Resend',
        'Déploiement en production sur Vercel',
      ],
      challenges: [
        'Intégrité des données financières saisies',
        'Synchronisation frontend/backend fiable',
        'Configuration multi-environnements (local/Vercel)',
      ],
      learnings: [
        'Architecture fullstack React + Supabase',
        'PostgreSQL et sécurité des clés côté serveur',
        'Déploiement Vercel avec variables d’environnement',
      ],
    },
    {
      id: 'prospectia',
      slug: 'prospectia',
      name: 'PROSPECTiA',
      shortDescription:
        'CRM de prospection commerciale (ProspectAI) : FastAPI + React, rôles Admin, Commercial et Manager.',
      description:
        'PROSPECTiA (ProspectAI) est un CRM de prospection commerciale construit avec FastAPI et React. Il gère les comptes et pipelines de prospection avec trois rôles (Admin, Commercial, Manager), des comptes de démonstration seedés, un frontend SPA déployé automatiquement sur GitHub Pages et une API documentée (Swagger /docs) déployée sur Render.',
      objective:
        'Automatiser et structurer la prospection commerciale avec un CRM par rôles, simple à déployer et à démontrer.',
      technologies: ['Python', 'FastAPI', 'React', 'Vite', 'SQLite', 'GitHub Pages', 'Render', 'OpenAPI'],
      status: 'development',
      statusLabel: 'En développement',
      category: 'développement',
      githubUrl: 'https://github.com/Igor9944/PROSPECTiA',
      demoUrl: 'https://igor9944.github.io/PROSPECTiA/',
      screenshots: ['/images/projects/prospectia-1.svg'],
      featured: true,
      startDate: '2026',
      endDate: undefined,
      highlights: [
        'CRM de prospection avec gestion par rôles',
        'Backend FastAPI documenté (OpenAPI/Swagger)',
        'Frontend SPA déployé sur GitHub Pages',
        'Comptes de démonstration seedés',
      ],
      challenges: [
        'Séparation front statique / API distante',
        'Gestion des permissions selon les rôles',
        'Déploiement double (GitHub Pages + Render)',
      ],
      learnings: [
        'FastAPI + React en architecture découplée',
        'Rôles et permissions applicatives',
        'CI de déploiement GitHub Pages',
      ],
    },
    {
      id: 'prospect-ia',
      slug: 'prospect-ia',
      name: 'Prospect IA',
      shortDescription:
        'Moteur d’enrichissement et d’outreach IA : interface publique statique et backend local, Gemini optionnel.',
      description:
        'Prospect IA combine une interface publique React déployée sur GitHub Pages avec un backend local Express qui assure l’enrichissement des contacts et la génération de messages d’outreach. Le moteur IA (Gemini) est optionnel : sans clé API, des heuristiques prennent le relais. L’URL de l’API est configurable selon l’environnement (Pages ou proxy de développement).',
      objective:
        'Expérimenter l’IA appliquée à la prospection : enrichissement de contacts et rédaction assistée, avec un fonctionnement 100 % local possible.',
      technologies: ['TypeScript', 'React', 'Vite', 'Express', 'Google Gemini API', 'GitHub Pages'],
      status: 'development',
      statusLabel: 'En développement',
      category: 'développement',
      githubUrl: 'https://github.com/Igor9944/prospect-ia',
      demoUrl: 'https://igor9944.github.io/prospect-ia/',
      screenshots: ['/images/projects/prospect-ia-1.svg'],
      featured: true,
      startDate: '2026',
      endDate: undefined,
      highlights: [
        'Enrichissement de contacts et outreach assisté par IA',
        'Backend local Express avec santé /api/health',
        'Gemini optionnel avec repli heuristique',
        'Frontend statique auto-déployé sur GitHub Pages',
      ],
      challenges: [
        'Architecture hybride front statique / backend local',
        'Configurabilité de l’API selon l’environnement',
        'Qualité des générations sans clé IA',
      ],
      learnings: [
        'Intégration d’APIs de modèle génératif',
        'Pattern client statique + service local',
        'Conception de replis heuristiques',
      ],
    },
  ],

  experiences: [
    {
      id: 'lead-univ-acan',
      role: 'Lead UNIV-ACAN',
      organization: 'UNIV-ACAN / Académie Numérique',
      location: 'Lomé, Togo',
      startDate: '2026',
      endDate: undefined,
      current: true,
      type: 'leadership',
      description:
        'Représentation et coordination des activités de l’Académie Numérique sur le campus ESGIS Adidogomé.',
      highlights: [
        'Animation de la communauté étudiante',
        'Partage de connaissances autour du numérique et de la cybersécurité',
      ],
    },
    {
      id: 'independant',
      role: 'Prestataire indépendant',
      organization: 'Indépendant',
      location: 'Lomé, Togo',
      startDate: undefined,
      endDate: undefined,
      current: true,
      type: 'freelance',
      description:
        'Prestataire de services numériques indépendant : support client, gestion opérationnelle et suivi de transactions pour des services numériques et paiements en ligne.',
      highlights: ['Support client', 'Gestion opérationnelle et suivi de transactions'],
    },
    {
      id: 'anpe-togo',
      role: 'Infographiste Stagiaire',
      organization: 'ANPE-Togo',
      location: 'Lomé, Togo',
      startDate: '2025',
      endDate: '2025',
      current: false,
      type: 'stage',
      description:
        'Stage étudiant en infographie à l’ANPE-Togo en 2025. Production de supports visuels selon les cahiers des charges et les délais.',
      highlights: ['Production de supports visuels', 'Respect des cahiers des charges et des délais'],
    },
  ],
  engagement: {
    title: 'Engagement & Leadership',
    subtitle: 'Implication étudiante et associative',
    description: 'Lead UNIV-ACAN au sein de l’Académie Numérique sur le campus ESGIS Adidogomé depuis 2026.',
    items: [
      {
        role: 'Lead UNIV-ACAN',
        organization: 'UNIV-ACAN / Académie Numérique',
        location: 'Lomé, Togo',
        period: '2026 – En cours',
        description: 'Représentation et coordination des activités de l’Académie Numérique sur le campus.',
        highlights: ['Animation communautaire', 'Partage de connaissances autour du numérique et de la cybersécurité'],
      },
    ],
  },
  formation: {
    title: 'Formation',
    subtitle: 'Parcours académique',
    items: [
      {
        institution: 'ESGIS-Togo Campus Adidogomé',
        degree: 'Licence 3 Informatique',
        field: 'Réseaux et Télécommunications / Sécurité Informatique',
        period: '2026-2027',
        location: 'Lomé, Togo',
        status: 'En cours',
        description: 'Licence 3 Informatique, Réseaux et Télécommunications / Sécurité Informatique, en cours.',
      },
    ],
  },
  certifications: [
    {
      id: 'cisco-it-essentials',
      name: 'IT Essentials',
      provider: 'Cisco Networking Academy',
      date: 'Juillet 2026',
      image: '/certificates/cisco-it-essentials.svg',
      skills: ['Hardware', 'OS installation', 'Networking basics', 'Troubleshooting', 'Security fundamentals'],
      description:
        "Formation complète sur le matériel informatique, l'installation des systèmes d'exploitation, les bases du réseau, le dépannage et les fondamentaux de la sécurité.",
    },
    {
      id: 'cisco-networking-basics',
      name: 'Networking Basics',
      provider: 'Cisco Networking Academy',
      date: 'Juillet 2026',
      image: '/certificates/cisco-networking-basics.svg',
      skills: ['OSI/TCP-IP', 'IP addressing', 'Routing/switching basics', 'Wireless', 'Network services'],
      description:
        'Introduction aux concepts de réseautage : modèles OSI/TCP-IP, adressage IP, bases du routage et commutation, sans fil et services réseau.',
    },
    {
      id: 'cisco-packet-tracer',
      name: 'Premiers pas avec Cisco Packet Tracer',
      provider: 'Cisco Networking Academy',
      date: 'Juillet 2026',
      image: '/certificates/cisco-packet-tracer.svg',
      skills: ['Network simulation', 'Device configuration', 'Protocol visualization', 'IoT basics', 'Assessment'],
      description:
        "Maîtrise de Cisco Packet Tracer pour la simulation de réseaux, configuration d'équipements, visualisation de protocoles et bases IoT.",
    },
    {
      id: 'cisco-intro-cyber',
      name: 'Introduction à la cybersécurité',
      provider: 'Cisco Networking Academy',
      date: 'Février 2026',
      image: '/certificates/cisco-intro-cybersecurity.svg',
      skills: ['Cybersecurity fundamentals', 'Threat landscape', 'Security controls', 'Career pathways'],
      description:
        'Couvre les bases de la cybersécurité : paysage des menaces, contrôles de sécurité, gestion des risques et parcours de carrière dans le domaine.',
    },
    {
      id: 'cisco-intro-python',
      name: 'Introduction to Python',
      provider: 'Cisco Networking Academy',
      date: 'Août 2025',
      image: '/certificates/cisco-intro-python.svg',
      skills: ['Syntax', 'Data structures', 'Functions', 'Modules', 'File I/O', 'Error handling'],
      description:
        "Apprentissage de la programmation Python : syntaxe, structures de données, fonctions, modules, gestion de fichiers et traitement d'erreurs.",
    },
  ],
  langues: [
    {
      name: 'Français',
      level: 'Courant',
      description: 'Langue de scolarité et de travail courante',
    },
    {
      name: 'Anglais',
      level: 'Intermédiaire technique',
      description: 'Lecture de documentation technique, compréhension écrite et orale',
    },
    {
      name: 'Éwé',
      level: 'Langue maternelle',
      description: "Langue parlée couramment en famille et dans l'entourage",
    },
  ],
  contact: {
    title: 'Me contacter',
    subtitle: 'À la recherche d’un stage en cybersécurité SOC / Blue Team ou en Support IT / Sécurité.',
    email: contactEmail,
    phone1: '+228 71 31 85 99',
    phone2: '+228 79 77 40 10',
    location: 'Lomé, Togo',
    formEnabled: true,
  },
  contactDescription:
    'À la recherche d’un stage au sein d’une équipe SOC / Blue Team ou en Support IT / Sécurité. N’hésitez pas à m’écrire.',
  availabilityTags: ['Stage', 'SOC / Blue Team', 'Support IT / Sécurité'],
  privacyPolicy:
    "Vos données sont utilisées uniquement pour répondre à votre message. Aucune donnée n'est vendue ou partagée.",
  projectsDescription:
    'Une sélection de mes projets en cybersécurité, développement et support IT. Chaque projet représente un apprentissage concret.',
  experiencesDescription: 'Engagement étudiant, prestations de services numériques et expérience en infographie.',
  certificationsDescription:
    'Certifications Cisco Networking Academy validées dans le cadre de ma formation et de mon apprentissage continu.',
  footer: {
    copyright: '© 2026 Dylan Igor Yao Mawuenyegan ADIGBLI. Tous droits réservés.',
    madeWith: 'Construit avec Next.js 15, Tailwind v4, Motion & passion pour la cybersécurité.',
  },
};

export const navItems = [
  { label: 'Accueil', href: '#hero' },
  { label: 'À propos', href: '#about' },
  { label: 'Compétences', href: '#skills' },
  { label: 'Projets', href: '#projects' },
  { label: 'Expériences', href: '#experience' },
  { label: 'Engagement', href: '#engagement' },
  { label: 'Formation', href: '#formation' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Langues', href: '#langues' },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return siteConfig.projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return siteConfig.projects.filter((p) => p.featured);
}

export function getProjectsByCategory(category: Project['category']): Project[] {
  return siteConfig.projects.filter((p) => p.category === category);
}

export function getAllCategories(): (Project['category'] | 'all')[] {
  return ['all', 'cybersecurity', 'outils', 'développement', 'awareness'];
}

export function getAllProjectSlugs(): string[] {
  return siteConfig.projects.map((p) => p.slug);
}
