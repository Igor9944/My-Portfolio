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
    "Stagiaire en cybersécurité spécialisé SOC / Blue Team et Support IT. Étudiant en Licence 3 Informatique (Réseaux, Télécommunications et Sécurité Informatique) à l'ESGIS-Togo Campus Adidogomé. Passionné par la défense des systèmes d'information, l'analyse de logs, la détection de menaces et l'automatisation de la sécurité.",
  email: contactEmail,
  phone1: '+228 71 31 85 99',
  phone2: '+228 79 77 40 10',
  location: 'Lomé, Togo',
  availability: 'Disponible pour stage, alternance ou premier emploi',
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
      "Stagiaire en cybersécurité spécialisé SOC / Blue Team et Support IT. Je construis des défenses, j'analyse des menaces et j'automatise la sécurité. Toujours en apprentissage, toujours en défense.",
    avatar: '/images/avatar.svg',
    availability: 'available',
    ctaPrimary: { label: 'Découvrir mon parcours', href: '#about' },
    ctaSecondary: { label: 'Télécharger mon CV', href: '/cv/dylan-adigbli-cv.pdf' },
    ctaTertiary: { label: 'Me contacter', href: '#contact' },
  },
  about: {
    title: 'À propos',
    subtitle: 'Mon parcours professionnel',
    description: [
      "Stagiaire en cybersécurité spécialisé SOC / Blue Team et Support IT, je suis actuellement en Licence 3 Informatique (Réseaux, Télécommunications et Sécurité Informatique) à l'ESGIS-Togo Campus Adidogomé (promotion 2026-2027).",
      "Mon parcours allie pratique technique en cybersécurité (analyse de logs, détection de menaces, administration système), compétences réseaux et support IT, ainsi qu'un engagement associatif en tant que Lead UNIV-ACAN. Je suis à la recherche d'un stage, d'une alternance ou d'un premier emploi en cybersécurité, SOC ou support informatique.",
      'Au-delà de la technique, j\'ai développé des capacités de leadership, d\'organisation d\'événements tech et de transmission de connaissances à travers mon engagement étudiant.',
    ],
    stats: [
      { label: 'Projets réalisés', value: '7' },
      { label: 'Certifications Cisco', value: '5' },
      { label: 'Domaines de compétence', value: '3' },
      { label: 'Langues parlées', value: '3' },
    ],
    avatar: '/images/avatar.svg',
    education: {
      institution: 'ESGIS-Togo Campus Adidogomé',
      degree: 'Licence 3 Informatique',
      field: 'Réseaux et Télécommunications / Sécurité Informatique',
      period: '2026-2027',
      location: 'Lomé, Togo',
    },
    orientation:
      'Je me spécialise dans les opérations SOC (Security Operations Center) et le Blue Team : surveillance continue, détection de menaces, réponse aux incidents, et analyse de logs. Mon objectif est de rejoindre une équipe de sécurité opérationnelle où je pourrai contribuer à la protection des actifs informationnels tout en continuant à apprendre.',
    motivations: [
      'Protéger les organisations contre les cybermenaces réelles',
      'Comprendre l\'attaquant pour mieux défendre (mindset Purple Team)',
      'Automatiser les tâches répétitives pour me concentrer sur l\'analyse à haute valeur',
      'Transmettre mes connaissances par le mentorat et la sensibilisation',
      'Rester à jour dans un domaine en évolution constante',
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
        description: 'Opérations SOC, détection de menaces, réponse aux incidents, analyse de logs.',
        skills: [
          {
            name: 'SOC / Blue Team Operations',
            level: 'pratique',
            description: 'Surveillance, détection, réponse aux incidents',
          },
          {
            name: 'Analyse de logs & SIEM',
            level: 'intermédiaire',
            description: 'Wazuh, SIEM Lite (Python/SQLite), corrélation d\'événements, hunting',
          },
          {
            name: 'Détection de menaces',
            level: 'pratique',
            description: 'MITRE ATT&CK, IOC, threat intelligence',
          },
          {
            name: 'Analyse de phishing',
            level: 'intermédiaire',
            description: 'Headers (SPF/DKIM/DMARC), URLs (VirusTotal, URLhaus), pièces jointes',
          },
          {
            name: 'SSL/TLS & PKI',
            level: 'notions',
            description: 'Certificats, handshake, vulnérabilités SSL',
          },
        ],
      },
      {
        id: 'reseaux-systemes',
        name: 'Réseaux, Systèmes & Support IT',
        icon: 'network',
        color: 'var(--accent-secondary)',
        description: 'Administration réseau, support utilisateur, virtualisation, Linux/Windows.',
        skills: [
          {
            name: 'Linux (Ubuntu, Kali, Debian)',
            level: 'pratique',
            description: 'Admin, CIS Benchmarks, durcissement SSH, nftables/iptables, auditd',
          },
          {
            name: 'Windows Server / Active Directory',
            level: 'intermédiaire',
            description: 'GPO, utilisateurs, audit, Event Viewer',
          },
          {
            name: 'Analyse de trafic (Wireshark)',
            level: 'pratique',
            description: 'PCAP, filtres, protocoles, anomalies',
          },
          {
            name: 'Nmap & Énumération réseau',
            level: 'intermédiaire',
            description: 'Scan ports, services, OS, scripts NSE',
          },
          {
            name: 'TCP/IP, DNS, HTTP/HTTPS',
            level: 'intermédiaire',
            description: 'Couches, handshake, en-têtes, redirections',
          },
          {
            name: 'Virtualisation (VirtualBox, VMware, Packet Tracer)',
            level: 'pratique',
            description: 'Labos isolés, snapshots, réseaux virtuels, simulation Cisco',
          },
          {
            name: 'Support IT & Dépannage',
            level: 'pratique',
            description: 'Assistance utilisateur, installation OS, résolution d\'incidents',
          },
        ],
      },
      {
        id: 'developpement-donnees',
        name: 'Développement & Données',
        icon: 'code',
        color: '#8b5cf6',
        description: 'Programmation, scripts d\'automatisation, gestion de bases de données.',
        skills: [
          {
            name: 'Python (scripts, automation)',
            level: 'pratique',
            description: 'Scapy, FastAPI, Requests, outils CLI, OCR',
          },
          {
            name: 'Bash / Shell',
            level: 'intermédiaire',
            description: 'Automatisation, traitement texte, cron',
          },
          {
            name: 'Git & GitHub',
            level: 'pratique',
            description: 'Workflow, branches, PR, Actions, Pages',
          },
          {
            name: 'SQL & Bases de données',
            level: 'intermédiaire',
            description: 'PostgreSQL, SQLite, Supabase, conception et requêtes',
          },
          {
            name: 'React / Next.js / TypeScript',
            level: 'intermédiaire',
            description: 'React, Next.js App Router, TypeScript, Vite, Node.js',
          },
          {
            name: 'Markdown & Documentation',
            level: 'pratique',
            description: 'README, docs techniques, guides',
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
        'Plateforme de cybersécurité en production : détection de menaces, analyse d\'URL et de fichiers, alertes Telegram.',
      description:
        "TOGO-SHIELD est une plateforme de cybersécurité opérationnelle en production. Elle centralise la détection de menaces via l'analyse d'URL (URLhaus, VirusTotal), l'analyse de fichiers (Tesseract OCR), et l'envoi d'alertes en temps réel par bot Telegram. L'architecture combine un backend FastAPI, une base PostgreSQL, un frontend React/Vite, et des intégrations avec des sources de threat intelligence.",
      objective:
        'Fournir un outil de détection et d\'alerting accessible pour analyser des URLs et fichiers suspects, avec notifications instantanées aux administrateurs.',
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
      githubUrl: 'https://github.com/Igor9944/togo-shield',
      demoUrl: undefined,
      screenshots: ['/images/projects/togo-shield-1.svg'],
      featured: true,
      startDate: '2026',
      endDate: undefined,
      highlights: [
        'Analyse d\'URL via VirusTotal et URLhaus',
        'Analyse de fichiers avec OCR (Tesseract)',
        'Alertes temps réel par bot Telegram',
        'Backend FastAPI avec base PostgreSQL',
        'Frontend React/Vite avec Tailwind CSS',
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
        'Capture et analyse de trafic réseau en Python (projet CodeAlpha 2026).',
      description:
        'Sniffer réseau basique développé dans le cadre du programme CodeAlpha Cybersécurité 2026. Capture les paquets en temps réel, filtre par protocole/port/IP, affiche les en-têtes et payloads. Interface CLI avec couleurs, export PCAP/JSON pour analyse ultérieure.',
      objective:
        'Comprendre le fonctionnement bas niveau des protocoles réseau en implémentant un captureur de paquets raw socket, et pratiquer l\'analyse de trafic suspect.',
      technologies: ['Python', 'Scapy', 'Socket', 'Argparse', 'Rich'],
      status: 'production',
      statusLabel: 'Terminé (GitHub)',
      category: 'outils',
      githubUrl: 'https://github.com/Igor9944/codealpha-network-sniffer',
      demoUrl: undefined,
      screenshots: ['/images/projects/sniffer-1.svg'],
      featured: true,
      startDate: '2026',
      endDate: undefined,
      highlights: [
        'Capture raw socket (Linux) / WinPcap (Windows)',
        'Filtres BPF (protocole, port, hôte)',
        'Décodage HTTP, DNS, TLS ClientHello',
        'Export PCAP pour analyse Wireshark',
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
        'Application fullstack de gestion et trading (projet collaboratif en production).',
      description:
        'TradeVault PRO est une application fullstack développée en collaboration, en production sur Vercel. Elle permet la gestion de portefeuilles, le suivi d\'actifs et des fonctionnalités de trading. L\'architecture utilise React/TypeScript côté frontend, Node.js côté backend, Supabase comme base de données et authentification, avec déploiement continu.',
      objective:
        'Construire une plateforme complète de gestion financière et de trading, avec authentification sécurisée, base de données relationnelle et déploiement cloud.',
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
      demoUrl: undefined,
      screenshots: ['/images/projects/tradevault-1.svg'],
      featured: true,
      startDate: '2026',
      endDate: undefined,
      highlights: [
        'Fullstack React/TypeScript + Node.js',
        'Base de données Supabase (PostgreSQL)',
        'Authentification et gestion des sessions',
        'Déploiement en production sur Vercel',
        'Interface responsive et moderne',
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
        'Responsable de la cellule ESGIS Adidogomé au sein de l\'Académie Numérique UNIV-ACAN. Coordination des activités étudiantes, organisation d\'événements tech, et liaison avec l\'administration.',
      highlights: [
        'Organisation de 3 hackathons et 5 ateliers techniques',
        'Gestion d\'une équipe de 15 bénévoles (planning, communication, logistique)',
        'Partenariats avec entreprises locales pour stages et conférences',
        'Augmentation des adhésions sur l\'année',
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
        'Prestation de services en cybersécurité, support IT et développement pour des clients locaux. Audit basique, configuration de sécurité, dépannage informatique et développement d\'outils personnalisés.',
      highlights: [
        'Audit de sécurité pour petites structures',
        'Configuration et durcissement de systèmes',
        'Développement d\'outils d\'automatisation',
        'Support utilisateur et dépannage',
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
        'Stage d\'infographiste au sein de l\'ANPE-Togo. Réalisation de supports de communication visuelle, conception graphique et mise en page de documents institutionnels.',
      highlights: [
        'Conception de supports de communication visuelle',
        'Mise en page de documents institutionnels',
        'Travail en équipe dans un environnement professionnel',
      ],
    },
  ],
  engagement: {
    title: 'Engagement & Leadership',
    subtitle: 'Implication étudiante et associative',
    description:
      'Au-delà de la technique, je m\'investis activement dans la vie étudiante et associative, avec un rôle de leadership au sein de l\'Académie Numérique UNIV-ACAN.',
    items: [
      {
        role: 'Lead UNIV-ACAN',
        organization: 'UNIV-ACAN / Académie Numérique',
        location: 'Lomé, Togo',
        period: '2026 - En cours',
        description:
          'Responsable de la cellule ESGIS Adidogomé. Coordination des activités étudiantes, organisation d\'événements tech, liaison avec l\'administration.',
        highlights: [
          'Organisation de 3 hackathons et 5 ateliers techniques',
          'Gestion d\'une équipe de 15 bénévoles',
          'Partenariats avec entreprises locales',
          'Augmentation des adhésions',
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
          'Formation supérieure en informatique avec spécialisation en réseaux, télécommunications et sécurité informatique. Modules : administration Linux/Windows, réseaux avancés, cybersécurité, développement sécurisé, cryptographie, audit, gouvernance, droit du numérique.',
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
      name: 'Packet Tracer',
      provider: 'Cisco Networking Academy',
      date: 'Juillet 2026',
      image: '/certificates/cisco-packet-tracer.svg',
      skills: ['Network simulation', 'Device configuration', 'Protocol visualization', 'IoT basics', 'Assessment'],
      description: 'Maîtrise de Cisco Packet Tracer pour la simulation de réseaux, configuration d\'équipements, visualisation de protocoles et bases IoT.',
    },
    {
      id: 'cisco-intro-cyber',
      name: 'Introduction to Cybersecurity',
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
      'Disponible pour des opportunités de stage, alternance ou premier emploi en cybersécurité (SOC, Blue Team, Security Operations) et support IT.',
    email: contactEmail,
    phone1: '+228 71 31 85 99',
    phone2: '+228 79 77 40 10',
    location: 'Lomé, Togo (ouvert au remote / relocation)',
    formEnabled: true,
  },
  contactDescription:
    'Disponible pour des opportunités de stage, alternance ou premier emploi en cybersécurité (SOC, Blue Team, Security Operations) et support IT. N\'hésitez pas à m\'écrire.',
  availabilityTags: ['Stage', 'Alternance', 'Premier emploi', 'Remote', 'Relocation'],
  privacyPolicy: 'Vos données sont utilisées uniquement pour répondre à votre message. Aucune donnée n\'est vendue ou partagée.',
  projectsDescription: 'Une sélection de mes projets en cybersécurité, développement et support IT. Chaque projet représente un apprentissage concret.',
  experiencesDescription: 'Mon parcours professionnel et associatif, alliant technique, leadership et transmission.',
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