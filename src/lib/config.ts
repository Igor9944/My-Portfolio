import type {
  SiteConfig,
  SkillCategory,
  Project,
  Experience,
  Certification,
  Language,
} from '@/types';

export type {
  Project,
  SkillCategory,
  Experience,
  Certification,
  Language,
  SiteConfig,
};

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
    animatedTitles: [
      'Stagiaire Cybersécurité',
      'SOC / Blue Team',
      'Support IT',
    ],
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
      "J’ai réalisé des projets en Python/FastAPI et Scapy, ainsi qu’en administration Linux/Windows. Je recherche un stage au sein d’une équipe SOC / Blue Team ou en Support IT / Sécurité.",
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
      'Chaque compétence est évaluée selon mon expérience réelle sur projets. Aucun pourcentage de maîtrise n\'est affiché : seuls trois niveaux sont utilisés — Pratique sur projets, Niveau intermédiaire, Notions & apprentissage.',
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
        'Plateforme de cybersécurité en production : détection de phishing, analyse de contenus suspects et scoring des risques.',
      description:
        "TOGO-SHIELD est une plateforme de détection de phishing et d'analyse de contenus suspects. Elle propose un moteur de scoring des risques de 0 à 100, l'analyse isolée d'URL avec VirusTotal et URLhaus, ainsi que l'extraction de données par OCR (Tesseract) et le parsing de PDF, DOCX et images. Le projet utilise React/Vite, FastAPI et PostgreSQL, avec des alertes par bot Telegram.",
      objective:
        'Détecter le phishing et analyser des contenus suspects grâce au scoring des risques, à des sources de Threat Intelligence et à l’extraction de données depuis des fichiers.',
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
        'Scoring des risques de 0 à 100',
        'Analyse d’URL isolée avec VirusTotal et URLhaus',
        'OCR avec Tesseract et parsing de PDF, DOCX et images',
        'Interface React/Vite, backend FastAPI et PostgreSQL',
        'Alertes par bot Telegram',
      ],
      challenges: [
        'Intégration de multiples APIs de threat intelligence',
        'Gestion des taux de requête (rate limiting)',
        'Sécurisation des données analysées',
        'Déploiement en production',
      ],
      learnings: [
        'Threat intelligence & IOC enrichment',
        'Architecture backend FastAPI + PostgreSQL',
        'Automatisation d\'alertes via Telegram Bot API',
      ],
    },
    {
      id: 'codealpha-sniffer',
      slug: 'codealpha-sniffer',
      name: 'CodeAlpha Basic Network Sniffer',
      shortDescription:
        'Analyseur de paquets réseau en Python et Scapy, réalisé dans le cadre du programme étudiant CodeAlpha.',
      description:
        'Développement d’un analyseur de paquets réseau en Python et Scapy dans le cadre du programme étudiant CodeAlpha. Le projet permet la capture et l’inspection de trafic IPv4, IPv6, ARP, TCP, UDP, ICMP et DNS, ainsi que l’utilisation de filtres BPF pour isoler des flux.',
      objective:
        'Pratiquer la capture et l’analyse de paquets réseau et isoler des flux avec des filtres BPF.',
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
        'Développement en Python avec Scapy',
        'Capture et inspection IPv4, IPv6, ARP, TCP, UDP, ICMP et DNS',
        'Filtres BPF pour isoler des flux réseau',
      ],
      challenges: [
        'Privilèges root/admin requis pour raw sockets',
        'Fragmentation IP / reassembly TCP',
        'Performance sur liens haut débit',
      ],
      learnings: [
        'Programmation réseau bas niveau (socket, struct)',
        'Internes TCP/IP, flags, fenêtre, retransmission',
        'Scapy comme abstraction réseau puissante',
      ],
    },
    {
      id: 'tradevault-pro',
      slug: 'tradevault-pro',
      name: 'TradeVault PRO',
      shortDescription:
        'Application SaaS collaborative en production, développée avec React, TypeScript, Node.js et Supabase.',
      description:
        'TradeVault PRO est une application SaaS développée en collaboration et déployée en production. Elle utilise React, TypeScript, Node.js et Supabase, avec authentification et gestion des accès.',
      objective:
        'Concevoir et déployer une application SaaS fullstack avec authentification et gestion des accès.',
      technologies: [
        'React',
        'TypeScript',
        'Node.js',
        'Supabase',
        'SQL',
        'Vercel',
        'Tailwind CSS',
      ],
      status: 'production',
      statusLabel: 'En production',
      category: 'développement',
      githubUrl: 'https://github.com/Igor9944/tradevault-pro',
      demoUrl: 'https://tradevault-silk.vercel.app',
      screenshots: ['/images/projects/tradevault-1.svg'],
      featured: true,
      startDate: '2026',
      endDate: undefined,
      highlights: [
        'Application fullstack React, TypeScript et Node.js',
        'Supabase et SQL',
        'Authentification et gestion des sessions',
        'Déploiement en production sur Vercel',
      ],
      challenges: [
        'Synchronisation frontend/backend en temps réel',
        'Sécurisation des données financières',
        'Déploiement et CI/CD',
      ],
      learnings: [
        'Architecture fullstack moderne',
        'Supabase & PostgreSQL en production',
        'Déploiement Vercel avec variables d\'environnement',
      ],
    },
    {
      id: 'siem-lite',
      slug: 'siem-lite',
      name: 'SIEM Lite',
      shortDescription:
        'SIEM léger pour détection de menaces et corrélation d\'événements de sécurité.',
      description:
        'SIEM Lite est un outil de gestion d\'événements de sécurité (Security Information and Event Management) conçu pour les petites structures. Il centralise les logs de plusieurs sources (pare-feu, serveurs, postes), applique des règles de corrélation pour détecter des comportements anormaux, et génère des alertes priorisées pour l\'équipe SOC. Construit avec Python et une base SQLite pour un déploiement simple.',
      objective:
        'Fournir un SIEM accessible, léger et déployable rapidement pour permettre aux petites organisations de détecter et répondre aux incidents de sécurité sans infrastructure lourde.',
      technologies: ['Python', 'SQLite', 'JSON logging', 'Regex', 'MITRE ATT&CK', 'Tailwind CSS'],
      status: 'development',
      statusLabel: 'En développement',
      category: 'cybersecurity',
      githubUrl: 'https://github.com/Igor9944/siem-lite',
      demoUrl: undefined,
      screenshots: ['/images/projects/siem-lite-1.svg'],
      featured: false,
      startDate: '2026',
      endDate: undefined,
      highlights: [
        'Collecte et centralisation de logs multi-sources',
        'Règles de corrélation pour détection d\'anomalies',
        'Alertes priorisées par criticité',
        'Interface de visualisation des événements',
        'Mapping MITRE ATT&CK',
      ],
      challenges: [
        'Normalisation de formats de logs hétérogènes',
        'Réduction des faux positifs',
        'Performance sur gros volumes de logs',
      ],
      learnings: [
        'Architecture SIEM et corrélation d\'événements',
        'Frameworks MITRE ATT&CK',
        'Traitement de flux de logs en temps réel',
      ],
    },
    {
      id: 'phish-scan',
      slug: 'phish-scan',
      name: 'PhishScan',
      shortDescription:
        'Outil d\'analyse de phishing : headers, URLs et pièces jointes suspectes.',
      description:
        'PhishScan analyse les emails suspects pour détecter les tentatives de phishing. Il examine les en-têtes email (SPF, DKIM, DMARC), extrait et vérifie les URLs contre des bases de réputation, analyse les pièces jointes, et génère un rapport de risque avec score de confiance. Destiné aux utilisateurs et aux équipes SOC pour le tri rapide d\'incidents de phishing.',
      objective:
        'Permettre l\'analyse rapide et automatisée d\'emails suspects pour détecter les campagnes de phishing et réduire le temps de réponse aux incidents.',
      technologies: ['Python', 'email parsing', 'SPF/DKIM/DMARC', 'VirusTotal API', 'URLhaus', 'Rich CLI'],
      status: 'production',
      statusLabel: 'Terminé (GitHub)',
      category: 'outils',
      githubUrl: 'https://github.com/Igor9944/phish-scan',
      demoUrl: undefined,
      screenshots: ['/images/projects/phish-scan-1.svg'],
      featured: true,
      startDate: '2026',
      endDate: undefined,
      highlights: [
        'Analyse des en-têtes email (SPF, DKIM, DMARC)',
        'Vérification d\'URL contre bases de réputation',
        'Analyse de pièces jointes suspectes',
        'Score de risque et rapport détaillé',
        'Interface CLI couleur pour analyste SOC',
      ],
      challenges: [
        'Parsing robuste des en-têtes email complexes',
        'Gestion des limites d\'API de threat intelligence',
        'Réduction des faux positifs sur légitime marketing',
      ],
      learnings: [
        'Protocoles email et authentification (SPF, DKIM, DMARC)',
        'Intégration d\'APIs de threat intelligence',
        'Analyse forensique d\'emails de phishing',
      ],
    },
    {
      id: 'hardening-linux',
      slug: 'hardening-linux',
      name: 'Linux Hardening Lab',
      shortDescription:
        'Laboratoire de durcissement de systèmes Linux avec scripts d\'automatisation.',
      description:
        'Linux Hardening Lab est un ensemble de scripts et de configurations pour durcissement de serveurs Linux. Il applique les recommandations CIS Benchmarks, configure le pare-feu (iptables/nftables), durcit SSH, désactive les services inutiles, configure l\'audit (auditd), et automatise les mises à jour de sécurité. Inclut un checklist de vérification et des scripts de remédiation.',
      objective:
        'Fournir une méthode reproductible de durcissement Linux pour réduire la surface d\'attaque des serveurs et respecter les standards de sécurité.',
      technologies: ['Bash', 'Linux (Ubuntu/Debian)', 'SSH hardening', 'iptables/nftables', 'auditd', 'CIS Benchmarks'],
      status: 'production',
      statusLabel: 'Terminé (GitHub)',
      category: 'outils',
      githubUrl: 'https://github.com/Igor9944/linux-hardening-lab',
      demoUrl: undefined,
      screenshots: ['/images/projects/hardening-linux-1.svg'],
      featured: false,
      startDate: '2026',
      endDate: undefined,
      highlights: [
        'Application des recommandations CIS Benchmarks',
        'Durcissement SSH (clés, non-root, ports)',
        'Configuration pare-feu iptables/nftables',
        'Audit système avec auditd',
        'Scripts de remédiation automatisés',
      ],
      challenges: [
        'Compatibilité entre différentes distributions Linux',
        'Équilibrer sécurité et disponibilité des services',
        'Automatisation sans casser la production',
      ],
      learnings: [
        'Durcissement système Linux (hardening)',
        'Benchmarks de sécurité CIS',
        'Administration Linux avancée et audit',
      ],
    },
    {
      id: 'awareness-campaign',
      slug: 'awareness-campaign',
      name: 'Campagne de Sensibilisation Cybersécurité',
      shortDescription:
        'Programme de sensibilisation à la cybersécurité pour étudiants et employés.',
      description:
        'Conception et déploiement d\'une campagne de sensibilisation à la cybersécurité au sein de l\'ESGIS-Togo. Ateliers pratiques, quiz interactifs, affichage numérique, et simulations de phishing pour former les utilisateurs aux bonnes pratiques de sécurité. Objectif : réduire le risque humain, premier vecteur d\'attaque.',
      objective:
        'Former et responsabiliser les utilisateurs face aux cybermenaces (phishing, mots de passe, ingénierie sociale) à travers un programme éducatif engageant et mesurable.',
      technologies: ['HTML/CSS/JS', 'Quiz interactif', 'Simulations phishing', 'Affichage numérique', 'Google Forms'],
      status: 'production',
      statusLabel: 'Déployé',
      category: 'awareness',
      githubUrl: undefined,
      demoUrl: undefined,
      screenshots: ['/images/projects/awareness-1.svg'],
      featured: false,
      startDate: '2026',
      endDate: undefined,
      highlights: [
        'Ateliers pratiques cybersécurité',
        'Simulations de phishing et analyse des résultats',
        'Quiz interactifs et évaluation des acquis',
        'Affichage numérique de sensibilisation',
        'Rapport d\'impact sur la réduction du risque humain',
      ],
      challenges: [
        'Engager des utilisateurs non techniques',
        'Mesurer l\'efficacité de la sensibilisation',
        'Adapter le contenu à différents niveaux de compétence',
      ],
      learnings: [
        'Sensibilisation à la sécurité (Security Awareness)',
        'Ingénierie sociale et phishing',
        'Pédagogie de la cybersécurité',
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
      highlights: [
        'Support client',
        'Gestion opérationnelle et suivi de transactions',
      ],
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
      highlights: [
        'Production de supports visuels',
        'Respect des cahiers des charges et des délais',
      ],
    },
  ],
  engagement: {
    title: 'Engagement & Leadership',
    subtitle: 'Implication étudiante et associative',
    description:
      'Lead UNIV-ACAN au sein de l’Académie Numérique sur le campus ESGIS Adidogomé depuis 2026.',
    items: [
      {
        role: 'Lead UNIV-ACAN',
        organization: 'UNIV-ACAN / Académie Numérique',
        location: 'Lomé, Togo',
        period: '2026 – En cours',
        description:
          'Représentation et coordination des activités de l’Académie Numérique sur le campus.',
        highlights: [
          'Animation communautaire',
          'Partage de connaissances autour du numérique et de la cybersécurité',
        ],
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
          'Licence 3 Informatique, Réseaux et Télécommunications / Sécurité Informatique, en cours.',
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
      description: 'Formation complète sur le matériel informatique, l\'installation des systèmes d\'exploitation, les bases du réseau, le dépannage et les fondamentaux de la sécurité.',
    },
    {
      id: 'cisco-networking-basics',
      name: 'Networking Basics',
      provider: 'Cisco Networking Academy',
      date: 'Juillet 2026',
      image: '/certificates/cisco-networking-basics.svg',
      skills: ['OSI/TCP-IP', 'IP addressing', 'Routing/switching basics', 'Wireless', 'Network services'],
      description: 'Introduction aux concepts de réseautage : modèles OSI/TCP-IP, adressage IP, bases du routage et commutation, sans fil et services réseau.',
    },
    {
      id: 'cisco-packet-tracer',
      name: 'Premiers pas avec Cisco Packet Tracer',
      provider: 'Cisco Networking Academy',
      date: 'Juillet 2026',
      image: '/certificates/cisco-packet-tracer.svg',
      skills: ['Network simulation', 'Device configuration', 'Protocol visualization', 'IoT basics', 'Assessment'],
      description: 'Maîtrise de Cisco Packet Tracer pour la simulation de réseaux, configuration d\'équipements, visualisation de protocoles et bases IoT.',
    },
    {
      id: 'cisco-intro-cyber',
      name: 'Introduction à la cybersécurité',
      provider: 'Cisco Networking Academy',
      date: 'Février 2026',
      image: '/certificates/cisco-intro-cybersecurity.svg',
      skills: ['Cybersecurity fundamentals', 'Threat landscape', 'Security controls', 'Career pathways'],
      description: 'Couvre les bases de la cybersécurité : paysage des menaces, contrôles de sécurité, gestion des risques et parcours de carrière dans le domaine.',
    },
    {
      id: 'cisco-intro-python',
      name: 'Introduction to Python',
      provider: 'Cisco Networking Academy',
      date: 'Août 2025',
      image: '/certificates/cisco-intro-python.svg',
      skills: ['Syntax', 'Data structures', 'Functions', 'Modules', 'File I/O', 'Error handling'],
      description: 'Apprentissage de la programmation Python : syntaxe, structures de données, fonctions, modules, gestion de fichiers et traitement d\'erreurs.',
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
      description: 'Langue parlée couramment en famille et dans l\'entourage',
    },
  ],
  contact: {
    title: 'Me contacter',
    subtitle:
      'À la recherche d’un stage en cybersécurité SOC / Blue Team ou en Support IT / Sécurité.',
    email: contactEmail,
    phone1: '+228 71 31 85 99',
    phone2: '+228 79 77 40 10',
    location: 'Lomé, Togo',
    formEnabled: true,
  },
  contactDescription:
    'À la recherche d’un stage au sein d’une équipe SOC / Blue Team ou en Support IT / Sécurité. N’hésitez pas à m’écrire.',
  availabilityTags: ['Stage', 'SOC / Blue Team', 'Support IT / Sécurité'],
  privacyPolicy: 'Vos données sont utilisées uniquement pour répondre à votre message. Aucune donnée n\'est vendue ou partagée.',
  projectsDescription: 'Une sélection de mes projets en cybersécurité, développement et support IT. Chaque projet représente un apprentissage concret.',
  experiencesDescription: 'Engagement étudiant, prestations de services numériques et expérience en infographie.',
  certificationsDescription: 'Certifications Cisco Networking Academy validées dans le cadre de ma formation et de mon apprentissage continu.',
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
  return siteConfig.projects.find(p => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return siteConfig.projects.filter(p => p.featured);
}

export function getProjectsByCategory(category: Project['category']): Project[] {
  return siteConfig.projects.filter(p => p.category === category);
}

export function getAllCategories(): (Project['category'] | 'all')[] {
  return ['all', 'cybersecurity', 'outils', 'développement', 'awareness'];
}

export function getAllProjectSlugs(): string[] {
  return siteConfig.projects.map(p => p.slug);
}