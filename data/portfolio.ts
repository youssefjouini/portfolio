import {
  Award,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Languages,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  FolderOpen,
  Rocket,
  ShieldCheck,
  Sparkles
} from "lucide-react";

export const profile = {
  name: "Jouini Youssef",
  role: "Étudiant Ingénieur - Parcours Intelligence Artificielle",
  shortRole: "AI Engineering Student",
  location: "Tunis",
  phone: "+216 25 920 994",
  email: "youssef.jouini@esprit.tn",
  linkedin: "https://www.linkedin.com/in/youssef-jouini-783aa7317/",
  portfolio: "https://drive.google.com/drive/folders/1lbaW8cTIlRcsyFAiftU8cjco08focmXH?usp=drive_link",
  cv: "/cv_youssef_jouini_v3.docx",
  avatar: "/youssef.jpg",
  tagline:
    "Je conçois des expériences logicielles intelligentes, utiles et orientées impact humain.",
  summary:
    "Étudiant en 1ère année cycle ingénieur - parcours Intelligence Artificielle à ESPRIT, passionné par l'innovation, la technologie et la résolution de problèmes de manière intelligente. Curieux, motivé et orienté résultats, je cherche à développer mon expertise en IA appliquée et à contribuer à des projets concrets."
};

export const stats = [
  { value: "7+", label: "Projets majeurs" },
  { value: "20+", label: "Fonctionnalités IA sur SMM" },
  { value: "3", label: "Prix et distinctions" },
  { value: "2025", label: "CTO iDeep" }
];

export const skills = [
  {
    title: "IA & Data",
    icon: BrainCircuit,
    items: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP / IA", "PyTorch / TensorFlow", "Scikit-learn", "Pandas", "RAG"]
  },
  {
    title: "Full-Stack",
    icon: Code2,
    items: ["React.js", "Next.js", "Django REST", "Flask", "HTML5 / CSS3", "JavaScript", "PHP", "REST APIs"]
  },
  {
    title: "Data & BI",
    icon: Sparkles,
    items: ["SQL / MySQL / PL-SQL", "SSMS / SSIS", "Power BI", "Data Warehousing", "ETL"]
  },
  {
    title: "Engineering Tools",
    icon: Rocket,
    items: ["Python", "C / C++", "Qt Creator", "Git", "Linux / Unix", "VS Community", "Flutter", "Dart", "Supabase"]
  }
];

export const projects = [
  {
    title: "SMM - Application Desktop pour Mall Management",
    year: "2024",
    badge: "1er Prix Bal des Projets",
    description:
      "Application desktop avec 20+ fonctionnalités IA intégrées: recommandation, prédiction et NLP. Gestion complète de mall: tenants, inventaire, analytics et tableaux de bord.",
    stack: ["Python", "Qt Creator", "Deep Learning", "SQL", "Power BI"]
  },
  {
    title: "IBSAAR - Voice Web App pour Malvoyants",
    year: "2026",
    badge: "Accessibilité vocale",
    description:
      "Application web 100% vocale pour les personnes aveugles avec navigation WCAG accessible, NLP, synthèse vocale et reconnaissance vocale en temps réel.",
    stack: ["React.js", "Flask", "Python", "HTML5", "CSS3", "JavaScript"]
  },
  {
    title: "EatFit - Plateforme Nutrition & Bien-être",
    year: "2025",
    badge: "HealthTech",
    description:
      "Plateforme réunissant nutritionnistes, coachs sportifs et propriétaires de business, avec plans alimentaires, suivi clients et dashboards analytiques.",
    stack: ["Django REST Framework", "React.js", "MySQL", "Power BI"]
  },
  {
    title: "AZ Airlines - ML pour Compagnie Aérienne",
    year: "2025",
    badge: "Machine Learning",
    description:
      "Modèle de Machine Learning pour la prédiction et la segmentation de passagers, avec pipeline ETL complet, data warehousing et reporting décisionnel.",
    stack: ["Python", "Scikit-learn", "Pandas", "SSMS", "SSIS", "Power BI"]
  },
  {
    title: "AI Media Credibility",
    year: "2025-2026",
    badge: "Deepfake Detection",
    description:
      "Système IA de détection de vidéos générées par IA, deepfakes et contenus manipulés via artefacts visuels, analyse temporelle et scoring de crédibilité.",
    stack: ["Python", "PyTorch / TensorFlow", "OpenCV", "React.js", "Django REST"]
  },
  {
    title: "PharmaManager - Gestion Pharmaceutique",
    year: "2025-2026",
    badge: "iDeep",
    description:
      "Application desktop multiplateforme pour pharmacies: gestion de stock, fiches clients et facturation, synchronisation cloud temps réel via Supabase.",
    stack: ["Flutter", "Dart", "Supabase", "PostgreSQL", "REST APIs"]
  },
  {
    title: "Gabest - Plateforme IA Anti-Pollution",
    year: "Avril 2026",
    badge: "Hackathon H12 Innovation",
    description:
      "Plateforme de matching agriculture-industrie pour réduire la pollution à Gabès en valorisant le phosphogypse et les déchets organiques.",
    stack: ["Computer Vision", "RAG", "Machine Learning", "APIs", "Python"]
  }
];

export const experience = [
  {
    role: "CTO",
    company: "iDeep - Startup de développement logiciel, Tunisie",
    period: "2025 - En cours",
    points: [
      "Co-fondation et direction technique d'une jeune startup tunisienne spécialisée en développement de solutions logicielles sur mesure.",
      "Pilotage de l'architecture technique, choix technologiques, encadrement de l'équipe de développement et gestion du cycle complet des projets clients.",
      "Réalisation clé: PharmaManager, application desktop Flutter / Dart / Supabase pour la gestion de stock, clients et facturation pharmaceutique."
    ]
  }
];

export const education = [
  {
    title: "Cycle Ingénieur - Parcours Intelligence Artificielle",
    place: "ESPRIT - École Supérieure Privée d'Ingénierie et de Technologies, Tunis",
    period: "2025 - En cours"
  },
  {
    title: "Classes Préparatoires Intégrées",
    place: "ESPRIT - École Supérieure Privée d'Ingénierie et de Technologies, Tunis",
    period: "2023 - 2025"
  }
];

export const distinctions = [
  "1er Prix - Bal des Projets ESPRIT (Projet SMM)",
  "1er Prix - Game Development & Design Day: Meilleur Jeu & Meilleur Projet",
  "3ème Place - Compétition Interclasses ESPRIT 2026"
];

export const activities = [
  "Hackathon MaraTech - Février 2026 (participation)",
  "Compétition Interclasses ESPRIT - 2025 (participation) & 2026 (3ème place)",
  "Hackathon H12 Innovation - AI Healing Gabès - Avril 2026",
  "Tuteur en algorithmique C et C++ - événement C/OO Algorithme, ESPRIT"
];

export const certifications = [
  "Fundamentals of Deep Learning - NVIDIA / ESPRIT",
  "Generative AI with Diffusion Models - NVIDIA",
  "Hedera - Certification Blockchain (Hedera Hashgraph) - Novembre 2025"
];

export const languages = [
  { name: "Arabe", level: "Bilingue / Langue natale" },
  { name: "Français", level: "Capacité professionnelle complète" },
  { name: "Anglais", level: "Compétence professionnelle" }
];

export const navItems = [
  { href: "#about", label: "Profil" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projets" },
  { href: "#experience", label: "Expérience" },
  { href: "#contact", label: "Contact" }
];

export const contactCards = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Téléphone", value: profile.phone, href: `tel:${profile.phone.replaceAll(" ", "")}` },
  { icon: MapPin, label: "Localisation", value: profile.location, href: "#" }
];

export const socialLinks = [
  { icon: Linkedin, label: "LinkedIn", value: "youssef-jouini", href: profile.linkedin },
  { icon: FolderOpen, label: "Portfolio Drive", value: "Dossier projets", href: profile.portfolio }
];

export const sectionIcons = {
  about: ShieldCheck,
  experience: BriefcaseBusiness,
  education: GraduationCap,
  awards: Award,
  languages: Languages
};
