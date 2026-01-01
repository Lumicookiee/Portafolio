import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

const projectsData = [
  {
    title: "📌 Portafolio Personal (este sitio)",
    description: "Desarrollo de mi portafolio personal como aplicación web moderna, con enfoque en rendimiento, seguridad y arquitectura limpia. Implementa tecnologías modernas y sirve como vitrina de proyectos, habilidades y experiencia técnica.",
    imageId: "project-1",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "ShadCN UI", "Arquitectura", "Performance", "UX"],
    liveUrl: "#",
    repoUrl: "#",
  },
];

export default function ProjectsSection() {
  return (
    <section id="proyectos" className="w-full py-24 md:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Proyectos Destacados</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Una selección de proyectos que demuestran mi experiencia en desarrollo de software, ciberseguridad y resolución de problemas técnicos.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 py-12">
          {projectsData.map((project, index) => {
            const image = PlaceHolderImages.find(p => p.id === project.imageId);
            return (
              <Card key={index} className="grid lg:grid-cols-2 overflow-hidden hover:shadow-lg hover:shadow-primary/20 transition-shadow duration-300 w-full">
                <div className="relative min-h-[250px] lg:min-h-full">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={`Thumbnail for ${project.title}`}
                      data-ai-hint={image.imageHint}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="flex flex-col p-6">
                  <CardHeader>
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map(tag => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </CardContent>
                  <div className="flex flex-col sm:flex-row gap-4 px-6 pb-6">
                    <Button asChild variant="outline" className="flex-1">
                      <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" /> Código Fuente
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
