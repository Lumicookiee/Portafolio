export const educationData = [
  {
    institution: "Google",
    logoUrl: "/images/education/google.png",
    degree: "Fundamentos de la Ciberseguridad",
    year: "2024",
    certificateFile: "/certificates/google-cybersecurity-foundations.pdf",
    certificateImage:
      "/images/certificates/google-cybersecurity-foundations.jpg",
    type: "cert",
    slug: "google-cybersecurity-foundations",
    courseUrl: "https://www.coursera.org/verify/2S4ERDRAU6UF",
    longDescription:
      "Primer curso del Certificado Profesional de Ciberseguridad de Google. Proporciona una visión integral de la profesión de ciberseguridad, abordando las responsabilidades clave de un analista de nivel inicial, la evolución del campo y la importancia de la seguridad en las operaciones empresariales. Incluye el estudio de marcos de seguridad comunes, controles, los ocho dominios del CISSP y los principios de Confidencialidad, Integridad y Disponibilidad (Triada CIA), preparando para comprender el impacto de los ataques, la ética profesional y las herramientas estándar del sector.",
    learningOutcomes: [
      "Comprensión de las habilidades y conocimientos fundamentales de un analista de ciberseguridad junior.",
      "Análisis del impacto de incidentes de seguridad en las operaciones empresariales.",
      "Aplicación de principios éticos y buenas prácticas en ciberseguridad.",
      "Identificación y uso conceptual de herramientas comunes empleadas por analistas de seguridad.",
    ],
    topics: [
      "Información de Identificación Personal (PII)",
      "Ciberriesgo y estrategia de seguridad",
      "Seguridad informática y análisis de redes",
      "Controles de seguridad",
      "Marcos y estándares de seguridad (ISSAF)",
      "Ética de datos y conducta profesional",
      "Gestión de Eventos e Información de Seguridad (SIEM)",
      "Fundamentos generales de ciberseguridad",
    ],
  },
];

export type EducationItem = (typeof educationData)[0];

/*
╔══════════════════════════════════════════════════════╗
║  Desarrollado por: Meyel Córdoba                     ║
║  Portafolio personal — Software & Ciberseguridad     ║
║  Discord: gomitah_ · https://dsc.gg/hyperlumi        ║
╚══════════════════════════════════════════════════════╝
*/
