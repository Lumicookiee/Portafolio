export const educationData = [
  {
    institution: "Google",
    logoId: "institution-google",
    degree: "Foundations of Cybersecurity",
    year: "2024",
    credentialUrl: "#",
    type: "cert",
    slug: "google-cybersecurity-foundations",
    longDescription: "Este programa de certificación de Google proporciona una base sólida en los conceptos y prácticas fundamentales de la ciberseguridad. Los participantes aprenden a identificar riesgos, utilizar herramientas de seguridad y aplicar las mejores prácticas para proteger redes, sistemas y datos.",
    topics: [
      "Principios de seguridad de la información (CIA Triad)",
      "Identificación y gestión de riesgos y amenazas",
      "Seguridad de redes y comunicaciones",
      "Criptografía básica y su aplicación",
      "Políticas de seguridad y normativas",
      "Herramientas para monitoreo y análisis de seguridad (SIEM, IDS/IPS)",
      "Respuesta a incidentes y análisis forense digital",
      "Ética profesional y legalidad en ciberseguridad",
    ]
  }
];

export type EducationItem = typeof educationData[0];
