import type { SiteConfig, SkillCategory, Project, Experience, Certification, Language } from '@/types';

export type { Project, SkillCategory, Experience, Certification, Language, SiteConfig };

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'yao.adigbli@esgis.org';

export const siteConfig: SiteConfig = {
  name: 'Dylan Igor Yao Mawuenyegan ADIGBLI',
  title: 'Stagiaire Cybersécurité · SOC / Blue Team · Support IT',
  description:
    "Étudiant en Licence 3 Informatique, Réseaux et Télécommunications / Sécurité Informatique à l'ESGIS-Togo (campus Adidogomé), année 2026-2027 en cours, et Lead UNIV-ACAN. Orienté défense des systèmes, analyse réseau, détection du phishing et support IT. Développe des projets pratiques en Python, Rust et technologies web, notamment des outils d'analyse réseau et une plateforme de détection de contenus suspects. Recherche un stage en SOC / Blue Team ou Support IT / Sécurité.",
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
      "Étudiant en Licence 3 Informatique, Réseaux et Télécommunications / Sécurité Informatique à l'ESGIS-Togo (campus Adidogomé), année 2026-2027 en cours, et Lead UNIV-ACAN. J'oriente mon parcours vers la défense des systèmes, l'analyse réseau, la détection du phishing et le support IT.",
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
      "Étudiant en Licence 3 Informatique, Réseaux et Télécommunications / Sécurité Informatique à l'ESGIS-Togo (campus Adidogomé), année 2026-2027 en cours, et Lead UNIV-ACAN. Mon parcours est orienté vers la défense des systèmes, l'analyse réseau, la détection du phishing et le support IT.",
      "Je développe des projets pratiques en Python, Rust et technologies web — outils d'analyse réseau, plateforme de détection de contenus suspects, applications web — ainsi que des projets d'administration Linux/Windows. Je recherche un stage au sein d'une équipe SOC / Blue Team ou en Support IT / Sécurité.",
      "En tant que Lead UNIV-ACAN, je contribue à la coordination des activités de l'Académie Numérique sur le campus et au partage de connaissances autour du numérique et de la cybersécurité.",
    ],
    stats: [
      { label: 'Projets réalisés', value: '8' },
      { label: 'Certifications & parcours', value: '21' },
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
      "Je recherche un stage au sein d'une équipe SOC / Blue Team ou en Support IT / Sécurité, avec un intérêt particulier pour la surveillance, l'analyse réseau, l'identification de contenus suspects, l'administration des environnements Linux/Windows et l'amélioration de la sécurité des systèmes.",
    motivations: [
      'Contribuer à la défense des systèmes d’information',
      'Analyser le trafic réseau et identifier les contenus suspects',
      'Apporter un support IT utile aux utilisateurs',
      'Administrer et sécuriser les environnements Linux/Windows',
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
        description:
          'Analyse du trafic réseau, capture de paquets, analyse de logs, détection de phishing, Threat Intelligence (VirusTotal, URLhaus), Nmap, Scapy, filtres BPF et notions de réponse aux incidents.',
        skills: [
          {
            name: 'Analyse du trafic réseau',
            level: 'pratique',
            description: 'Capture de paquets, Scapy et filtres BPF',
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
            name: 'Wireshark & Wazuh',
            level: 'notions',
            description: 'Analyse de trafic et supervision de sécurité (notions)',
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
        description: 'TCP/IP, Linux (Kali, Ubuntu), Windows / Windows Server, PowerShell, Bash, SSH, Cisco Packet Tracer et support utilisateur.',
        skills: [
          {
            name: 'Administration Linux & Windows Server',
            level: 'pratique',
            description: 'Administration système et gestion des environnements',
          },
          {
            name: 'Kali Linux, Ubuntu & VirtualBox',
            level: 'pratique',
            description: 'Environnements d’analyse et de test virtualisés',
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
        description: 'Python (FastAPI, Scapy), Rust, JavaScript/TypeScript, React, Node.js, bases de données et outils de collaboration.',
        skills: [
          {
            name: 'Python, FastAPI & Scapy',
            level: 'pratique',
            description: 'Développement d’applications et analyse réseau',
          },
          {
            name: 'Rust',
            level: 'pratique',
            description: 'Outil d’audit réseau Ro0t CLI et releases natives Windows/Linux',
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
      demoUrl: 'https://togo-shield-web.vercel.app',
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
      id: 'ro0t-cli',
      slug: 'ro0t-cli',
      name: 'Ro0t CLI / Ro0t Security Console',
      shortDescription:
        'Outil d’audit réseau en Rust distribué via npm et releases natives Windows/Linux, avec console web locale protégée par jeton.',
      description:
        "Ro0t CLI est un outil d’audit réseau développé en Rust, distribué via npm (ro0t-cli) et des releases natives Windows/Linux. La version documentée (v0.1.6) propose des diagnostics, un inventaire local passif, des scans limités au loopback, un historique SQLite et des rapports exportables ; la console web locale (Phase 1) est protégée par jeton. Les scans distants/LAN et l’IA dans la console ne sont pas présentés comme disponibles.",
      objective:
        'Fournir un outil d’audit réseau en Rust simple à installer (npm, binaires natifs) avec une console de supervision locale sécurisée.',
      technologies: ['Rust', 'React', 'TypeScript', 'SQLite', 'WebSocket', 'npm', 'GitHub Actions'],
      status: 'production',
      statusLabel: 'v0.1.6 publié · Console Phase 1',
      category: 'outils',
      githubUrl: 'https://github.com/Igor9944/Ro0t_h4ck',
      demoUrl: 'https://www.npmjs.com/package/ro0t-cli',
      screenshots: ['/images/projects/ro0t-1.svg'],
      featured: true,
      startDate: '2026',
      endDate: undefined,
      highlights: [
        'Outil d’audit réseau en Rust, distribué via npm et releases natives Windows/Linux',
        'Diagnostics, inventaire local passif et scans limités au loopback',
        'Historique SQLite et rapports exportables',
        'Console web locale (Phase 1) protégée par jeton',
      ],
      challenges: [
        'Publier des binaires natifs Windows/Linux via npm et GitHub Releases',
        'Garder les scans limités au loopback et protéger la console par jeton',
        'Documenter honnêtement les limites : pas de scans LAN, pas d’IA dans la console',
      ],
      learnings: [
        'Développement système et réseau en Rust',
        'Distribution npm et releases natives (Windows/Linux)',
        'Conception d’une console locale React/TypeScript + SQLite',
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
      statusLabel: 'Projet réalisé',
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
        'Plateforme de sensibilisation et de prévention des fraudes numériques (T-Money, Moov Money), avec analyse de liens/QR et assistant IA envisagé.',
      description:
        "CyberSafe Online est une plateforme de sensibilisation et de prévention des fraudes numériques en Afrique de l’Ouest, notamment les arnaques Mobile Money (T-Money et Moov Money) au Togo. Développée en TypeScript (React, TanStack) sous licence MIT, elle combine contenus pédagogiques et outils d’analyse pensés pour un public non technique ; l’analyse de liens/QR et un assistant IA (Gemini/Gemma, VirusTotal) sont envisagés.",
      objective:
        'Former et protéger les citoyens face aux fraudes Mobile Money et aux arnaques numériques, avec une interface simple et déployable.',
      technologies: ['TypeScript', 'React', 'TanStack', 'Gemini/Gemma', 'VirusTotal', 'Vercel'],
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
        'Analyse de liens/QR et assistant IA envisagés (Gemini/Gemma, VirusTotal)',
        'Parcours de sensibilisation pour utilisateurs non techniques',
        'Plateforme déployée sur Vercel',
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
        'Plateforme B2B multi-tenant : commerce, import-export, logistique, comptabilité et collaboration, avec tests de sécurité, de persistance et de gestion des acteurs.',
      description:
        'TradeLink SaaS est une plateforme B2B multi-tenant couvrant le commerce, l’import-export, la logistique, la comptabilité et la collaboration. Frontend React/TypeScript, backend Node.js, persistance Prisma avec PostgreSQL et Redis, conteneurs Docker et monitoring Prometheus. La documentation du dépôt mentionne des tests de sécurité, de persistance multi-tenant et de gestion des acteurs (entreprises, utilisateurs).',
      objective:
        'Construire un SaaS B2B multi-tenant robuste, testé et observables, de la sécurité d’authentification à la persistance des données.',
      technologies: ['React', 'TypeScript', 'Node.js', 'Prisma', 'PostgreSQL', 'Redis', 'Docker', 'Prometheus'],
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
        'Modules commerce, import-export, logistique, comptabilité et collaboration',
        'Architecture B2B multi-tenant avec Prisma, PostgreSQL et Redis',
        'Documentation du dépôt mentionnant tests de sécurité, persistance et gestion des acteurs',
        'Conteneurs Docker et monitoring Prometheus',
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
      statusLabel: 'Projet déployé',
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
        'CRM de prospection commerciale avec rôles Admin, Commercial et Manager, API documentée et frontend déployé sur GitHub Pages.',
      description:
        'PROSPECTiA (ProspectAI) est un CRM de prospection commerciale construit avec FastAPI et React. Il gère les comptes et pipelines de prospection avec trois rôles (Admin, Commercial, Manager), des comptes de démonstration seedés, une persistance SQLite/PostgreSQL, un frontend SPA déployé automatiquement sur GitHub Pages et une API documentée (Swagger /docs) déployée sur Render.',
      objective:
        'Automatiser et structurer la prospection commerciale avec un CRM par rôles, simple à déployer et à démontrer.',
      technologies: ['Python', 'FastAPI', 'React', 'Vite', 'SQLite', 'PostgreSQL', 'OpenAPI', 'GitHub Pages', 'Render'],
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
      id: 'codealpha',
      role: 'Stagiaire cybersécurité (programme étudiant)',
      organization: 'CodeAlpha',
      location: 'À distance',
      startDate: '2026',
      endDate: '2026',
      current: false,
      type: 'stage',
      description:
        'Stage étudiant en cybersécurité dans le cadre du programme CodeAlpha (2026, Task 1 — projet pédagogique) : développement d’un analyseur de paquets réseau en Python et Scapy. Capture et affichage de résumés IPv4, IPv6, ARP, TCP, UDP, ICMP et DNS, avec filtres BPF et limitation du nombre de paquets.',
      highlights: [
        'Analyseur de paquets réseau en Python et Scapy',
        'Résumés IPv4, IPv6, ARP, TCP, UDP, ICMP et DNS',
        'Filtres BPF et limitation du nombre de paquets',
      ],
    },
    {
      id: 'lead-univ-acan',
      role: 'Lead UNIV-ACAN',
      organization: 'UNIV-ACAN — Académie Numérique, campus ESGIS Adidogomé',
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
      role: 'Prestataire de services numériques',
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
      role: 'Stagiaire en infographie',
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
        organization: 'UNIV-ACAN — Académie Numérique, campus ESGIS Adidogomé',
        location: 'Lomé, Togo',
        period: '2026 – En cours',
        description:
          'Représentation et coordination des activités de l’Académie Numérique sur le campus ; animation de la communauté étudiante et partage de connaissances autour du numérique et de la cybersécurité.',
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
        description:
          'Licence 3 Informatique, Réseaux et Télécommunications / Sécurité Informatique (2026-2027, en cours). Diplôme de fin de Licence non encore obtenu.',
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
  // Parcours complémentaires visibles sur LinkedIn (intitulés repris du CV 2027).
  // Dates et organismes émetteurs non renseignés lorsqu'ils ne sont pas confirmés.
  linkedinCertifications: [
    "Parcours professionnel d'analyste en cybersécurité et défense",
    'Introduction to Penetration Testing',
    'Introduction to Virtual Machines',
    'Introduction to OSINT',
    'Introduction to PowerShell',
    'Introduction à la Cyber Security (HP)',
    'Mental Health in Cybersecurity',
    'CCNA: Introduction to Networks',
    'Introduction to Modern AI : AI for Professionals (HP)',
    'Prompt Like an Engineer : AI Power User Launchpad',
    'Claude Academy: AI Fluency Framework and Foundations',
    'Claude Academy: Introduction to Claude Cowork',
    'La pensée critique à l’ère de l’IA : Planification stratégique à l’ère de l’IA',
    'Digital Awareness : Apply AI: Update Your Resume',
    'Réseautage professionnel pour l’évolution de carrière',
    'Introduction to C# : guide d’orientation OPSWAT My OPSWAT Portal',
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
  experiencesDescription:
    'Stage cybersécurité (CodeAlpha), engagement étudiant, prestations de services numériques et expérience en infographie.',
  certificationsDescription:
    'Certifications Cisco Networking Academy et parcours complémentaires visibles sur LinkedIn, dans le cadre de ma formation et de mon apprentissage continu.',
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
