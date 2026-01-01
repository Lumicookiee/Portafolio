import { BrainCircuit, Database, Palette } from "lucide-react";

export const translations = {
  es: {
    nav: {
      home: "Inicio",
      education: "Educación",
      skills: "Habilidades",
      projects: "Proyectos",
    },
    hero: {
      title: "[ Meyel Cordoba ]",
      subtitles: [
        "Entusiasta de la IA",
        "Enfoque en Ingeniería de Datos",
        "Backend & APIs",
        "Sistemas y Automatización",
        "Infraestructura y Servidores",
        "Arquitectura de Software",
        "Desarrollo Full Stack",
        "Data & AI Driven Development",
      ],
      description:
        "Formación y certificaciones orientadas a ciberseguridad, con base sólida en sistemas, desarrollo de software y bases de datos.",
      buttons: {
        projects: "Mis Proyectos",
      },
    },
    education: {
      title: "Educación y Certificaciones",
      description:
        "Formación académica y certificaciones profesionales que respaldan mis competencias en desarrollo de software y sistemas.",
      viewCredential: "Ver Credencial",
      details: {
        back: "Volver a Educación",
        description: "Descripción",
        outcomes: "Competencias adquiridas",
        topics: "Temas Cubiertos",
        credential: "Credencial",
        certificate: "Certificado",
        view: "Ver credencial",
        download: "Descargar certificado (PDF)",
        professionalCert: "Certificación Profesional",
      },
      items: [
        {
          institution: "Google",
          logoUrl: "/images/education/google.png",
          degree: "Fundamentos de la Ciberseguridad",
          year: "2024",
          slug: "google-cybersecurity-foundations",
          certificateFile: "/certificates/google-cybersecurity-foundations.pdf",
          certificateImage:
            "/images/certificates/google-cybersecurity-foundations.jpg",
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
      ],
    },
    skills: {
      title: "Habilidades y Tecnologías",
      description:
        "Un vistazo a las herramientas y tecnologías que uso para dar vida a mis proyectos.",
      sections: {
        backend: "Backend y Sistemas",
        frontend: "Frontend y UI",
        data: "Datos e Infraestructura",
      },
      items: {
        backend: [
          { name: "Node.js" },
          { name: "Python" },
          { name: "APIs REST" },
          { name: "Automatización" },
        ],
        frontend: [
          { name: "React" },
          { name: "Next.js" },
          { name: "TypeScript" },
          { name: "UI Moderna" },
        ],
        data: [
          { name: "SQL" },
          { name: "Linux" },
          { name: "Ciberseguridad" },
          { name: "Infraestructura" },
        ],
      },
    },
    projects: {
      title: "Proyectos Destacados",
      description:
        "Una selección de proyectos que demuestran mi experiencia en desarrollo de software, ciberseguridad y resolución de problemas técnicos.",
      buttons: {
        source: "Código Fuente",
        live: "Ver Demo",
      },
      items: [
        {
          title: "📌 Portafolio Personal (este sitio)",
          description:
            "Desarrollo de mi portafolio personal como aplicación web moderna, con enfoque en rendimiento, seguridad y arquitectura limpia. Implementa tecnologías modernas y sirve como vitrina de proyectos, habilidades y experiencia técnica.",
          imageUrl: "/images/projects/portfolio-v1.jpg",
          tags: [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "ShadCN UI",
            "Arquitectura",
            "Performance",
            "UX",
          ],
          repoUrl: "#",
          liveUrl: "#",
        },
      ],
    },
    footer: {
      rights: "Todos los derechos reservados.",
    },
  },
  en: {
    nav: {
      home: "Home",
      education: "Education",
      skills: "Skills",
      projects: "Projects",
    },
    hero: {
      title: "[ Meyel Cordoba ]",
      subtitles: [
        "AI Enthusiast",
        "Data Engineering Focus",
        "Backend & APIs",
        "Systems & Automation",
        "Infrastructure & Servers",
        "Software Architecture",
        "Full Stack Development",
        "Data & AI Driven Development",
      ],
      description:
        "Training and certifications oriented towards cybersecurity, with a solid foundation in systems, software development, and databases.",
      buttons: {
        projects: "My Projects",
      },
    },
    education: {
      title: "Education & Certifications",
      description:
        "Academic background and professional certifications that back my skills in software development and systems.",
      viewCredential: "View Credential",
      details: {
        back: "Back to Education",
        description: "Description",
        outcomes: "Skills Acquired",
        topics: "Topics Covered",
        credential: "Credential",
        certificate: "Certificate",
        view: "View Credential",
        download: "Download Certificate (PDF)",
        professionalCert: "Professional Certification",
      },
      items: [
        {
          institution: "Google",
          logoUrl: "/images/education/google.png",
          degree: "Cybersecurity Foundations",
          year: "2024",
          slug: "google-cybersecurity-foundations",
          certificateFile: "/certificates/google-cybersecurity-foundations.pdf",
          certificateImage:
            "/images/certificates/google-cybersecurity-foundations.jpg",
          courseUrl: "https://www.coursera.org/verify/2S4ERDRAU6UF",
          longDescription:
            "First course of the Google Cybersecurity Professional Certificate. It provides a comprehensive overview of the cybersecurity profession, addressing key responsibilities of an entry-level analyst, the evolution of the field, and the importance of security in business operations. It includes the study of common security frameworks, controls, the eight CISSP domains, and the principles of Confidentiality, Integrity, and Availability (CIA Triad), preparing to understand the impact of attacks, professional ethics, and industry-standard tools.",
          learningOutcomes: [
            "Understanding of fundamental skills and knowledge of a junior cybersecurity analyst.",
            "Analysis of the impact of security incidents on business operations.",
            "Application of ethical principles and best practices in cybersecurity.",
            "Identification and conceptual use of common tools employed by security analysts.",
          ],
          topics: [
            "Personally Identifiable Information (PII)",
            "Cyber Risk and Security Strategy",
            "Computer Security and Network Analysis",
            "Security Controls",
            "Security Frameworks and Standards (ISSAF)",
            "Data Ethics and Professional Conduct",
            "Security Information and Event Management (SIEM)",
            "General Cybersecurity Fundamentals",
          ],
        },
      ],
    },
    skills: {
      title: "Skills & Technologies",
      description:
        "A glance at the tools and technologies I use to bring my projects to life.",
      sections: {
        backend: "Backend & Systems",
        frontend: "Frontend & UI",
        data: "Data & Infrastructure",
      },
      items: {
        backend: [
          { name: "Node.js" },
          { name: "Python" },
          { name: "REST APIs" },
          { name: "Automation" },
        ],
        frontend: [
          { name: "React" },
          { name: "Next.js" },
          { name: "TypeScript" },
          { name: "Modern UI" },
        ],
        data: [
          { name: "SQL" },
          { name: "Linux" },
          { name: "Cybersecurity" },
          { name: "Infrastructure" },
        ],
      },
    },
    projects: {
      title: "Featured Projects",
      description:
        "A selection of projects demonstrating my experience in software development, cybersecurity, and technical problem solving.",
      buttons: {
        source: "Source Code",
        live: "View Demo",
      },
      items: [
        {
          title: "📌 Personal Portfolio (this site)",
          description:
            "Development of my personal portfolio as a modern web application, focusing on performance, security, and clean architecture. It implements modern technologies and serves as a showcase for projects, skills, and technical experience.",
          imageUrl: "/images/projects/portfolio-v1.jpg",
          tags: [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "ShadCN UI",
            "Architecture",
            "Performance",
            "UX",
          ],
          repoUrl: "#",
          liveUrl: "#",
        },
      ],
    },
    footer: {
      rights: "All rights reserved.",
    },
  },
};

export type Language = "es" | "en";
export type TranslationState = typeof translations.es;

/*
╔══════════════════════════════════════════════════════╗
║  Desarrollado por: Meyel Córdoba                     ║
║  Portafolio personal — Software & Ciberseguridad     ║
║  Discord: gomitah_ · https://dsc.gg/hyperlumi        ║
╚══════════════════════════════════════════════════════╝
*/
