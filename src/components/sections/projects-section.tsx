import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

const projectsData = [
  {
    title: "Plataforma de E-commerce",
    description: "Una plataforma de comercio electrónico completa con gestión de productos, carrito de compras y pasarela de pago.",
    imageId: "project-1",
    tags: ["Next.js", "TypeScript", "Stripe"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "Dashboard de Análisis",
    description: "Un dashboard interactivo para visualizar datos complejos, con filtros dinámicos y exportación de informes.",
    imageId: "project-2",
    tags: ["React", "D3.js", "Node.js"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "Aplicación de Chat en Tiempo Real",
    description: "Una aplicación de mensajería instantánea construida con WebSockets para una comunicación fluida y en tiempo real.",
    imageId: "project-3",
    tags: ["Python", "FastAPI", "WebSockets"],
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
              Una selección de proyectos que demuestran mi pasión por el desarrollo y la resolución de problemas.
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
                    <Button asChild className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90">
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" /> Ver Demo
                      </a>
                    </Button>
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
