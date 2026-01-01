import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

const skillCategories = [
  {
    title: "🔐 Ciberseguridad",
    skills: [
      "Seguridad en aplicaciones web (OWASP Top 10)",
      "Hardening de servidores y sistemas",
      "Gestión de vulnerabilidades",
      "Autenticación, autorización y control de acceso",
      "Seguridad en APIs y backend",
    ],
  },
  {
    title: "🧠 Desarrollo Backend",
    skills: [
      "Node.js",
      "APIs REST",
      "Arquitectura de sistemas",
      "Automatización y scripting",
      "Python",
    ],
  },
  {
    title: "🌐 Desarrollo Frontend",
    skills: ["React", "Next.js", "TypeScript", "UI moderna y rendimiento web"],
  },
  {
    title: "🗄️ Datos y Sistemas",
    skills: [
      "Bases de datos SQL y NoSQL",
      "Modelado de datos",
      "Optimización y seguridad de datos",
    ],
  },
  {
    title: "⚙️ Infraestructura",
    skills: [
      "Servidores (Linux)",
      "Despliegue y configuración",
      "Monitoreo y buenas prácticas",
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="habilidades" className="w-full py-24 md:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              Habilidades y Tecnologías
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Tecnologías, herramientas y competencias que utilizo para desarrollar soluciones seguras, escalables y orientadas a sistemas.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <Card key={category.title} className="flex flex-col hover:shadow-lg hover:shadow-primary/20 transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-lg font-bold">{category.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow">
                <ul className="space-y-3">
                  {category.skills.map((skill) => (
                    <li key={skill} className="flex items-start">
                      <CheckCircle className="mr-3 h-5 w-5 flex-shrink-0 text-primary mt-0.5" />
                      <span className="text-sm text-muted-foreground">{skill}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}