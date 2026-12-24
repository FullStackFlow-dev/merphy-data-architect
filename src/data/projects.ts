import pythonPreview from "../assets/project-python.jpg";
import engineeringPreview from "../assets/project-engineering.jpg";
import analyticsPreview from "../assets/project-analytics.jpg";
import dwiWeather from "../assets/dwi-weather-intelligence.jpg";
import dwiCold from "../assets/dwi-cold-weather.jpg";
import dwiEtl from "../assets/dwi-etl-pipeline.jpg";
import dwiAnalytics from "../assets/dwi-analytics.jpg";
import artenovaArchitecture from "../assets/architecture-artenova.png";
import forgeboxDashboard from "../assets/forgebox-dashboard.jpg.asset.json";
import nexusdevHome from "../assets/nexusdev-preview.jpg.asset.json";
import artenovaStudio from "../assets/artenova-studio.png.asset.json";

export type ProjectDomain = "Data Engineering" | "Database Engineering" | "BI" | "Backend" | "Full Stack";

export type Project = {
  slug: string;
  title: string;
  domain: "Développement Python" | "Data Analyste" | "Data Engineer" | "Database Engineering" | "Full Stack";
  domains?: ProjectDomain[];
  summary: string;
  tags: string[];
  year: string;
  content: string;
  embedUrl?: string;
  /** URLs publiques exactes. Laisser vide si elles ne sont pas disponibles. */
  githubUrl?: string;
  demoUrl?: string;
  /** Remplacer par une capture réelle lorsque disponible. */
  previewImage: string;
  previewIsIllustration?: boolean;
  status?: "En développement";
  modules?: { name: string; description: string }[];
  gallery?: { image: string; caption: string }[];
};

export const projects: Project[] = [
  {
    slug: "dakar-weather-intelligence",
    title: "Dakar Weather Intelligence (DWI)",
    domain: "Data Engineer",
    domains: ["Data Engineering", "BI"],
    summary: "Plateforme intelligente de collecte, d'analyse et de prévision météorologique pour Dakar.",
    tags: ["Data Engineering", "ETL", "Analyse de données", "Power BI", "Météorologie"],
    year: "2026",
    status: "En développement",
    githubUrl: "https://github.com/FullStackFlow-dev/Dakar-Weather-Intelligence_-DWI-",
    demoUrl: "https://dakar-weather-intelligence.vercel.app",
    previewImage: dwiWeather,
    previewIsIllustration: false,
    content: "Dakar Weather Intelligence (DWI) est un projet en cours de développement à la croisée de l’ingénierie des données, de l’analyse et de la Business Intelligence. La plateforme vise à collecter, analyser et prévoir les conditions météorologiques de Dakar. Elle s’organise autour de quatre modules complémentaires.",
    modules: [
      { name: "Weather Intelligence", description: "Collecte, analyse et prévision météorologique pour Dakar." },
      { name: "Cold Weather Intelligence", description: "Analyse des épisodes de froid et des risques associés." },
      { name: "ETL Data Pipeline", description: "Extraction, transformation et chargement des données pour alimenter les analyses." },
      { name: "Power BI Analytics", description: "Tableaux de bord et visualisations des données météorologiques." },
    ],
    gallery: [
      { image: dwiWeather, caption: "Weather Intelligence — aperçu fourni" },
      { image: dwiCold, caption: "Cold Weather Intelligence — aperçu fourni" },
      { image: dwiEtl, caption: "ETL Data Pipeline — aperçu fourni" },
      { image: dwiAnalytics, caption: "Power BI Analytics — aperçu fourni" },
    ],
  },
  {
    slug: "forgebox-database-studio",
    title: "ForgeBox Database Studio",
    domain: "Database Engineering",
    domains: ["Database Engineering", "Data Engineering"],
    summary: "Plateforme d’ingénierie des données et des bases de données : modélisation, ETL, gouvernance et opérations assistées par IA.",
    tags: ["TypeScript", "Data Modeling", "ETL", "Gouvernance", "Multi-cloud"],
    year: "2026",
    githubUrl: "https://github.com/FullStackFlow-dev/ForgeBox-database-studio",
    demoUrl: "https://forgebox-database-studio.vercel.app",
    previewImage: forgeboxDashboard.url,
    previewIsIllustration: false,
    content: "ForgeBox Database Studio est une plateforme d’ingénierie de données et de bases de données en entreprise. La présentation du dépôt couvre la modélisation des données, l’ETL, la gouvernance, l’assistance par IA et les opérations multi-cloud. Le projet est conçu en Afrique pour les entreprises africaines et internationales.",
  },
  {
    slug: "nexusdev-blog-tech",
    title: "NexusDev Blog Tech",
    domain: "Full Stack",
    domains: ["Full Stack"],
    summary: "Plateforme de blog et portfolio moderne, centrée sur les fondamentaux du Web, l’accessibilité et les interfaces adaptatives.",
    tags: ["HTML", "CSS", "JavaScript", "Accessibilité"],
    year: "2025",
    githubUrl: "https://github.com/FullStackFlow-dev/NexusDev-Blog-Tech",
    demoUrl: "https://nexus-dev-blog-tech.vercel.app/",
    previewImage: nexusdevHome.url,
    previewIsIllustration: false,
    content: "NexusDev Blog Tech est un projet de blog et portfolio du parcours Développeur Full Stack. La présentation du dépôt met l’accent sur les fondamentaux du Web : manipulation du DOM, CSS moderne avec Grid et Flexbox, accessibilité et adaptation aux différents écrans.",
  },
  {
    slug: "artenova-design-prod",
    title: "ArtéNova Design Prod",
    domain: "Full Stack",
    domains: ["Full Stack"],
    summary: "Studio de branding génératif pour concevoir logos, typographies, palettes, mockups et kits d’identité visuelle.",
    tags: ["TypeScript", "Branding génératif", "Identité visuelle", "Brand Kit"],
    year: "2026",
    githubUrl: "https://github.com/FullStackFlow-dev/Artenova-Design-Prod",
    demoUrl: "https://artenova-design-prod.vercel.app",
    previewImage: artenovaStudio.url,
    previewIsIllustration: false,
    content: "ArtéNova Design Prod est un studio de branding génératif. Selon la présentation officielle du dépôt, il permet de concevoir des identités visuelles à partir d’un nom, d’un site web, d’une image ou d’un prompt : logos, typographies, palettes HEX/RGB, mockups et Brand Kit.",
  },
  {
    slug: "awsd-humanitarian-incident-intelligence",
    title: "AWSD Humanitarian Incident Intelligence (AHII)",
    domain: "Data Engineer",
    domains: ["Data Engineering", "Database Engineering", "BI"],
    summary: "Collecte, préparation et analyse des incidents de sécurité affectant les travailleurs humanitaires à l’échelle mondiale.",
    tags: ["Python", "MySQL", "Pandas", "ETL/ELT", "Bronze / Silver / Gold"],
    year: "2026",
    status: "En développement",
    githubUrl: "https://github.com/FullStackFlow-dev/AWSD-Humanitarian-Incident-Intelligence",
    previewImage: engineeringPreview,
    previewIsIllustration: true,
    content: "AHII exploite les données de l’Aid Worker Security Database distribuées sur Humanitarian Data Exchange (HDX). Le projet vise une architecture reproductible Bronze / Silver / Gold, des pipelines Python, des contrôles de qualité et une modélisation relationnelle MySQL. L’analyse porte sur les tendances temporelles, la répartition géographique et les catégories d’incidents documentées. Il ne fournit pas d’évaluations opérationnelles de sécurité ni de prédictions de menaces individuelles.",
  },
  {
    slug: "ai-usage-impact-intelligence",
    title: "AI Usage and Impact Intelligence Platform V1",
    domain: "Data Engineer",
    domains: ["Data Engineering", "Database Engineering", "BI"],
    summary: "Plateforme de données modulaire pour analyser l’adoption de l’IA et son impact sur la productivité.",
    tags: ["Python", "PostgreSQL", "Prefect", "Pandera", "Pydantic", "Docker"],
    year: "2026",
    githubUrl: "https://github.com/FullStackFlow-dev/AI-Usage-and-Impact-Intelligence-Platform-V1",
    previewImage: analyticsPreview,
    previewIsIllustration: true,
    content: "Cette plateforme modulaire est dédiée à l’analyse de l’adoption de l’IA et de son impact sur la productivité. Le dépôt décrit des pipelines ETL Python, des audits et validations de schéma avec Pandera et Pydantic, une modélisation PostgreSQL, l’orchestration Prefect, la conteneurisation Docker et des tests automatisés.",
  },
  {
    slug: "global-api-intelligence-platform",
    title: "Global API Intelligence Platform",
    domain: "Data Engineer",
    domains: ["Data Engineering", "Database Engineering", "BI", "Backend"],
    summary: "Plateforme d’ingénierie des données et de BI pour explorer l’écosystème mondial des API Web.",
    tags: ["Python", "FastAPI", "MySQL", "SQL Server", "MariaDB", "MongoDB", "Pandera", "Power BI"],
    year: "2026",
    githubUrl: "https://github.com/FullStackFlow-dev/Global-API-Intelligence-Platform",
    previewImage: engineeringPreview,
    previewIsIllustration: true,
    content: "Global API Intelligence Platform est dédiée à l’écosystème mondial des API Web. La présentation du dépôt décrit des pipelines ETL Python, une architecture multi-SGBD (MySQL 8.4, SQL Server, MariaDB, MongoDB), des contrôles qualité Pandera, des benchmarks, des tableaux de bord Power BI et une API FastAPI.",
  },
  {
    slug: "mobilite-urbaine-senegal",
    title: "Mobilité urbaine au Sénégal",
    domain: "Data Engineer",
    domains: ["Data Engineering", "Database Engineering", "BI"],
    summary: "Données synthétiques réalistes de VTC au Sénégal et pipeline Bronze / Silver / Gold pour tester une plateforme BI multi-sources.",
    tags: ["Python", "Faker", "SQL Server", "ETL/ELT", "pytest"],
    year: "2026",
    githubUrl: "https://github.com/merphy-mademba/Mirah-BI-Urban-Mobility-Analytics",
    previewImage: engineeringPreview,
    previewIsIllustration: true,
    content: "Projet de référence reproduisant le fonctionnement des plateformes de VTC au Sénégal : chauffeurs, passagers, véhicules, courses, paiements, zones de Dakar, évaluations et incidents. La génération est reproductible grâce à une graine (seed) et une volumétrie paramétrable, avec des heures de pointe et une tarification en FCFA.\n\nL’architecture distingue les données brutes et métadonnées d’ingestion (Bronze), le nettoyage, le typage et l’enrichissement (Silver), puis les agrégats, KPI et modèles analytiques (Gold). SQL Server est le SGBD cible. Les contrôles d’intégrité, de cohérence temporelle et de plausibilité, ainsi que les tests pytest, servent à valider la qualité et la robustesse de la plateforme BI sans utiliser de données personnelles réelles.",
  },
  {
    slug: "plateforme-api-python",
    githubUrl: "",
    demoUrl: "",
    previewImage: pythonPreview,
    previewIsIllustration: true,
    title: "API métier avec FastAPI",
    domain: "Développement Python",
    domains: ["Backend", "Full Stack"],
    summary:
      "API REST robuste et documentée, authentification, tests et déploiement continu.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Docker", "Git"],
    year: "2025",
    content:
      "Architecture modulaire, tests unitaires et d'intégration, CI/CD. Contenu provisoire à remplacer.",
  },
  {
    slug: "pipeline-data-etl",
    githubUrl: "",
    demoUrl: "",
    previewImage: engineeringPreview,
    previewIsIllustration: true,
    title: "Pipeline ETL analytique",
    domain: "Data Engineer",
    domains: ["Data Engineering"],
    summary:
      "Ingestion, nettoyage et modélisation de millions de lignes pour dashboards décisionnels.",
    tags: ["Python", "Airflow", "dbt", "Snowflake", "SQL"],
    year: "2024",
    content:
      "Orchestration robuste, qualité de données monitorée, KPIs métiers. Contenu provisoire à remplacer.",
  },
  {
    slug: "dashboard-ventes-powerbi",
    githubUrl: "",
    demoUrl: "https://playground.powerbi.com/sampleReportEmbed",
    previewImage: analyticsPreview,
    previewIsIllustration: true,
    title: "Dashboard de ventes Power BI",
    domain: "Data Analyste",
    domains: ["BI"],
    summary:
      "Analyse descriptive et visualisation interactive des performances commerciales.",
    tags: ["Power BI", "Excel", "Python", "Pandas", "Statistiques"],
    year: "2024",
    content:
      "Nettoyage de données, modélisation DAX, rapports interactifs. Contenu provisoire à remplacer.",
    embedUrl: "https://playground.powerbi.com/sampleReportEmbed",
  },
  {
    slug: "analyse-sentiments-reviews",
    githubUrl: "",
    demoUrl: "",
    previewImage: analyticsPreview,
    previewIsIllustration: true,
    title: "Analyse de sentiments de reviews",
    domain: "Data Analyste",
    summary:
      "Analyse textuelle et statistique d'avis clients pour en extraire les tendances.",
    tags: ["Python", "Pandas", "NLP", "Statistiques", "Visualisation"],
    year: "2025",
    content:
      "Collecte, nettoyage, visualisation et interprétation des résultats. Contenu provisoire à remplacer.",
  },
  {
    slug: "moteur-recommandation",
    githubUrl: "",
    demoUrl: "",
    previewImage: engineeringPreview,
    previewIsIllustration: true,
    title: "Moteur de recommandation",
    domain: "Data Engineer",
    summary:
      "Système de recommandation alimenté par un pipeline de données et des features stores.",
    tags: ["Python", "Airflow", "SQL", "Spark", "dbt"],
    year: "2023",
    content:
      "Feature store, embeddings, ranking et livraison des données. Contenu provisoire à remplacer.",
  },
  {
    slug: "wal-transit-engine",
    title: "WAL Transit Engine — West Africa Logistics Analytics",
    domain: "Data Engineer",
    domains: ["Data Engineering", "Database Engineering", "BI"],
    summary: "Plateforme analytique logistique couvrant dix pays d’Afrique de l’Ouest, conçue pour expérimenter les pipelines et alimenter MIRAH-BI.",
    tags: ["Python", "SQL", "Snowflake", "Bronze / Silver / Gold", "Data Quality"],
    year: "2026",
    status: "En développement",
    githubUrl: "https://github.com/FullStackFlow-dev/WAL-Transit-Engine-West-Africa-Logistics-Transit-Engine-",
    previewImage: engineeringPreview,
    previewIsIllustration: true,
    content: "Projet en développement pour la génération et l’analyse de données logistiques couvrant dix pays d’Afrique de l’Ouest. Le dépôt documente une architecture Bronze / Silver / Gold, le chargement Snowflake, la modélisation dimensionnelle et des KPI logistiques. Les données sont prévues pour des essais et démonstrations de la plateforme MIRAH-BI.",
    modules: [
      { name: "Données logistiques", description: "Génération de scénarios autour des chauffeurs, véhicules, entrepôts, expéditions et livraisons." },
      { name: "Pipeline analytique", description: "Organisation des transformations dans les couches Bronze, Silver et Gold." },
      { name: "Entrepôt Snowflake", description: "Chargement et modélisation des données pour l’analyse; la configuration reste propre à l’environnement de développement." },
      { name: "Qualité et indicateurs", description: "Documentation des contrôles de données et des KPI logistiques." },
    ],
  },
  {
    slug: "artenova-shop",
    title: "ArtéNova Shop",
    domain: "Full Stack",
    domains: ["Full Stack"],
    summary: "Vitrine e-commerce responsive dédiée aux créations, vêtements, chaussures et accessoires, avec catalogue et parcours panier.",
    tags: ["JavaScript", "HTML5", "CSS3", "Responsive Design", "E-commerce", "Next.js", "FastAPI", "PostgreSQL", "Vercel"],
    year: "2026",
    status: "En développement",
    githubUrl: "https://github.com/FullStackFlow-dev/Projet-Site-E-commerce-ArteNova-Shop",
    demoUrl: "https://artenova-shoponline.vercel.app",
    previewImage: analyticsPreview,
    previewIsIllustration: true,
    content: "ArtéNova Shop est une boutique e-commerce responsive dédiée aux créations artisanales, vêtements, chaussures et accessoires. La version actuelle, développée en HTML5, CSS3 et JavaScript natif, pose les bases de l'interface : vitrine produits, catalogue, pages de détail et parcours panier.\n\nL'architecture cible prévoit une évolution vers une stack moderne et adaptée au marché sénégalais : frontend Next.js déployé sur Vercel, backend FastAPI (Python) connecté à une base PostgreSQL, et intégration d'un agrégateur de paiement local pour encaisser Wave, Orange Money, cartes bancaires et le paiement instantané PI-SPI de la BCEAO.\n\nAu Sénégal, un agrégateur de paiement est indispensable pour couvrir les usages réels : il permet d'accepter en un seul point d'intégration l'ensemble des moyens de paiement locaux (mobile money, cartes Visa/Mastercard, paiement instantané interbancaire) sans multiplier les connexions directes avec chaque opérateur.",
    modules: [
      {
        name: "Interface et responsive design (état actuel)",
        description: "Structure HTML et styles CSS adaptatifs pour les écrans mobiles et desktop. Navigation catalogue, pages de détail produit et parcours panier développés en JavaScript natif.",
      },
      {
        name: "Architecture cible — Frontend",
        description: "Migration vers Next.js (SSR/SSG) pour le SEO e-commerce, le rendu serveur et les performances. Déploiement continu sur Vercel avec preview par branche, CDN global et HTTPS automatique. Domaine professionnel avec sitemap généré, balises Open Graph et données structurées JSON-LD pour les produits.",
      },
      {
        name: "Architecture cible — Backend API",
        description: "API REST développée avec FastAPI (Python) hébergée sur Railway ou Render. Modules : authentification clients (JWT + OAuth Google), gestion du catalogue et des stocks, traitement des commandes, intégration des paiements via agrégateur local. Base de données PostgreSQL managée via Supabase ou Neon.",
      },
      {
        name: "Architecture cible — Base de données PostgreSQL",
        description: "Modèle relationnel structuré autour de cinq entités principales : produits (catalogue, prix, images, catégories), clients (comptes, adresses), stocks (SKU, alertes de rupture), commandes (statuts, lignes) et paiements (transactions, références externes). Hébergement recommandé : Supabase (PostgreSQL managé, démarrage gratuit).",
      },
      {
        name: "Paiements — Agrégateurs actifs au Sénégal",
        description: "Au Sénégal, un agrégateur permet d'encaisser Wave, Orange Money, Mixx by Yas, cartes Visa/Mastercard et le paiement instantané PI-SPI de la BCEAO depuis une seule intégration API. Principaux agrégateurs recommandés : AFA PAY (PI-SPI, liens WhatsApp, paiements en masse), PayTech (PCI DSS, 3D Secure, TPE), KKiaPay (multi-pays Afrique de l'Ouest, modules e-commerce), Bictorys (compatible WooCommerce, Shopify, Magento), InTouch (API, paiements de masse à l'échelle africaine), SenePay (pages hébergées, liens de paiement, transferts en masse).",
      },
      {
        name: "Services externes",
        description: "Livraison : DHL Express, Chronopost, La Poste Sénégal, Yango Delivery. Emails transactionnels (confirmations, mots de passe) : Brevo (Sendinblue) ou Resend. Notifications push (promotions, suivi commande) : Firebase FCM ou OneSignal. Newsletter : Brevo ou Mailchimp. Analytics : Plausible (RGPD-friendly) ou Google Analytics 4. DNS et protection DDoS : Cloudflare (gratuit).",
      },
    ],
  },
  {
    slug: "mirah-bi-urban-mobility-analytics",
    title: "MIRAH-BI Urban Mobility Analytics",
    domain: "Data Engineer",
    domains: ["Data Engineering", "Database Engineering", "BI"],
    summary: "Jeu de données synthétiques de mobilité urbaine privée au Sénégal, conçu comme référence pour développer et valider MIRAH-BI.",
    tags: ["Python", "Faker", "SQL Server", "Bronze / Silver / Gold", "Data Quality"],
    year: "2026",
    status: "En développement",
    githubUrl: "https://github.com/FullStackFlow-dev/Urban-Mobility-Analytics",
    previewImage: engineeringPreview,
    previewIsIllustration: true,
    content: "Projet de référence pour la génération, la structuration et l’analyse de données synthétiques de mobilité urbaine privée au Sénégal. Le dépôt précise que les données réelles de plateformes sont confidentielles. SQL Server reçoit la couche Bronze de MIRAH-BI; les couches Silver et Gold servent de référence technique et méthodologique.",
    modules: [
      { name: "Génération synthétique", description: "Données de mobilité produites avec Python et Faker selon des règles métier documentées." },
      { name: "Couche Bronze", description: "Contrat d’échange destiné à la réception dans SQL Server." },
      { name: "Couches Silver et Gold", description: "Référence documentée pour le nettoyage, l’enrichissement, la modélisation et les KPI." },
      { name: "Qualité des données", description: "Contrôles et conventions décrits dans le dépôt pour fiabiliser les jeux de démonstration." },
    ],
  },
  {
    slug: "mirah-bi-test-platform",
    title: "MIRAH-BI Test Platform",
    domain: "Data Engineer",
    domains: ["Data Engineering", "Database Engineering", "BI"],
    summary: "Environnement de données synthétiques pour préparer, tester et valider les pipelines et connecteurs de la plateforme MIRAH-BI.",
    tags: ["Python", "Pandas", "NumPy", "PostgreSQL", "MySQL", "SQL Server", "Snowflake", "Airflow"],
    year: "2026",
    status: "En développement",
    githubUrl: "https://github.com/FullStackFlow-dev/MIRAH-BI-Test-Platform",
    previewImage: engineeringPreview,
    previewIsIllustration: true,
    content: "Environnement de test et de validation de données décrit dans le dépôt MIRAH-BI Test Platform. Il vise à produire des jeux de données réalistes et reproductibles pour développer les pipelines, tester des connecteurs PostgreSQL, MySQL, SQL Server et Snowflake, valider les processus ETL / ELT et les tableaux de bord Power BI.",
    modules: [
      { name: "Données synthétiques", description: "Jeux de données reproductibles destinés aux phases de conception et de validation." },
      { name: "Connecteurs et pipelines", description: "Scénarios de test pour plusieurs SGBD et les processus ETL / ELT." },
      { name: "Orchestration et BI", description: "Expérimentation avec Apache Airflow et validation de tableaux de bord Power BI." },
      { name: "Contrôles", description: "Vérifications de qualité et tests automatisés prévus par le projet." },
    ],
  },
  {
    slug: "automatisation-etl-python",
    githubUrl: "",
    demoUrl: "",
    previewImage: pythonPreview,
    previewIsIllustration: true,
    title: "Automatisation ETL en Python",
    domain: "Développement Python",
    domains: ["Data Engineering", "Backend"],
    summary: "Scripts Python d'extraction, transformation et chargement de données.",
    tags: ["Python", "Pandas", "SQL", "Airflow", "Git"],
    year: "2023",
    content:
      "Orchestration de tâches, gestion des erreurs, logging et monitoring. Contenu provisoire à remplacer.",
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const getProjectLinks = (project: Project) => ({
  github: project.githubUrl || undefined,
  demo: project.demoUrl || undefined,
});
