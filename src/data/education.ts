export const educationData = [
  {
    institution: "Google",
    logoId: "institution-google",
    degree: "Foundations of Cybersecurity",
    year: "2024",
    credentialUrl: "#",
    type: "cert",
    slug: "google-cybersecurity-foundations",
    longDescription: "Programa de certificación profesional de Google que proporciona una base sólida en los conceptos y prácticas fundamentales de la ciberseguridad. Se enfoca en la identificación de riesgos, el uso de herramientas de seguridad y la aplicación de buenas prácticas para la protección de redes, sistemas y datos.",
    topics: [
      "Principios de seguridad de la información (Triada CIA)",
      "Identificación, análisis y gestión de riesgos y amenazas",
      "Seguridad de redes y comunicaciones",
      "Fundamentos de criptografía y casos de uso",
      "Políticas de seguridad, normativas y cumplimiento",
      "Herramientas de monitoreo y análisis de seguridad (SIEM, IDS/IPS)",
      "Respuesta a incidentes y fundamentos de análisis forense digital",
      "Ética profesional y marco legal en ciberseguridad",
    ]
  }
];

export type EducationItem = typeof educationData[0];
