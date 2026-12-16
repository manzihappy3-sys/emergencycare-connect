import type { TranslationDictionary } from "./en";

export const fr: TranslationDictionary = {
  brand: {
    name: "EmergencyCare Connect",
    slogan: "Chaque Seconde Compte. Chaque Vie Compte.",
    disclaimer:
      "EmergencyCare Connect ne remplace pas les professionnels de santé qualifiés ni les services d'urgence officiels, et ne prétend jamais envoyer une ambulance sans confirmation d'un service agréé.",
  },
  nav: {
    home: "Accueil",
    hospitals: "Trouver un Hôpital",
    assistant: "Assistant IA",
    emergency: "Demande d'Urgence",
    dashboard: "Tableau de Bord",
    profile: "Profil d'Urgence",
    healthcare: "Portail Médical",
    admin: "Administration",
    login: "Connexion",
    register: "Commencer",
    logout: "Déconnexion",
  },
  hero: {
    badge: "Plateforme de Coordination des Urgences de Santé",
    title: "Clarté et Coordination Rapides Quand Chaque Seconde Compte",
    problem:
      "Lors d'urgences médicales, les patients et les proches font face à des retards critiques : incertitude sur l'établissement le plus proche, signes d'alerte graves ou partage rapide des informations vitales.",
    solution:
      "EmergencyCare Connect relie patients, aidants et établissements de santé partenaires grâce à des conseils de sécurité par IA, une carte interactive et des demandes d'urgence structurées.",
    ctaPrimary: "Commencer",
    ctaHospitals: "Trouver un Hôpital",
    ctaAssistant: "Explorer l'Assistant IA",
    ctaEmergency: "Envoyer une Demande d'Urgence",
    officialCallout:
      "Urgence vitale ? Appelez immédiatement les services d'urgence officiels (112 / 912 au Rwanda).",
  },
  features: {
    title: "Conçue pour la Réactivité et la Coordination Fiable",
    subtitle: "Six fonctionnalités clés pour réduire les barrières de communication sans remplacer les soignants.",
    items: [
      {
        title: "Demandes d'Urgence Structurées",
        description:
          "Enregistrez la catégorie, la description, le contact et la position GPS avec un numéro de référence unique.",
      },
      {
        title: "Assistant IA d'Urgence",
        description:
          "Orientation multilingue en anglais, kinyarwanda et français sur les signes d'alerte et les premiers secours généraux.",
      },
      {
        title: "Recherche Interactive d'Hôpitaux",
        description:
          "Localisez les hôpitaux et centres de santé sur OpenStreetMap avec itinéraires et informations vérifiées.",
      },
      {
        title: "Profil d'Urgence Protégé",
        description:
          "Stockez allergies, notes médicales importantes et contacts de confiance sous contrôle d'accès strict.",
      },
      {
        title: "Portail Établissements de Santé",
        description:
          "Le personnel médical autorisé consulte les demandes assignées et met à jour le statut en temps réel.",
      },
      {
        title: "Sécurité et Confidentialité",
        description:
          "Sécurité au niveau des lignes Supabase (RLS), autorisation serveur et journalisation des actions sensibles.",
      },
    ],
  },
  howItWorks: {
    title: "Comment Fonctionne EmergencyCare Connect",
    subtitle: "Un parcours transparent de l'orientation initiale à la coordination hospitalière.",
    steps: [
      {
        step: "01",
        title: "Évaluer et Obtenir des Conseils",
        description:
          "Consultez l'Assistant IA pour des consignes de sécurité, ou appelez les secours officiels en cas de danger vital.",
      },
      {
        step: "02",
        title: "Partager les Infos & la Position",
        description:
          "Soumettez une demande structurée avec la catégorie, le nom du patient et la géolocalisation optionnelle.",
      },
      {
        step: "03",
        title: "Contacter les Établissements",
        description:
          "Identifiez les hôpitaux ou centres de santé proches sur la carte et transmettez votre demande.",
      },
      {
        step: "04",
        title: "Suivre les Statuts Confirmés",
        description:
          "Suivez l'avancement validé uniquement par le personnel de santé autorisé.",
      },
    ],
  },
  facilitiesPreview: {
    badge: "Données de Démonstration",
    title: "Établissements de Santé Participants",
    subtitle:
      "Exemples d'établissements affichés à titre de démonstration. Les adresses, numéros et services réels doivent être vérifiés par un administrateur.",
    viewAll: "Ouvrir la Carte des Hôpitaux",
  },
  about: {
    title: "À Propos du Projet",
    description:
      "EmergencyCare Connect est un projet d'innovation en santé numérique développé par Manzi pour démontrer comment l'IA, la géolocalisation et la coordination sécurisée réduisent les barrières d'accès aux soins d'urgence.",
    note: "Construit avec Next.js, TypeScript, Tailwind CSS, Supabase PostgreSQL et OpenStreetMap.",
  },
  footer: {
    rights: "EmergencyCare Connect. Développé par Manzi.",
    quickLinks: "Plateforme",
    portals: "Portails",
    safety: "Sécurité & Transparence",
  },
};
