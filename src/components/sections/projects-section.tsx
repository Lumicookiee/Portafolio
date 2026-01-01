"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/context/language-context";

export default function ProjectsSection() {
  const { t } = useLanguage();

  return (
    <section id="proyectos" className="w-full py-24 md:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              {t.projects.title}
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {t.projects.description}
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 py-12">
          {t.projects.items.map((project, index) => {
            return (
              <Card
                key={index}
                className="grid lg:grid-cols-2 overflow-hidden hover:shadow-lg hover:shadow-primary/20 transition-shadow duration-300 w-full"
              >
                <div className="relative min-h-[250px] lg:min-h-full">
                  <Image
                    src={project.imageUrl}
                    alt={`Thumbnail for ${project.title}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col p-6">
                  <CardHeader>
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <div className="flex flex-col sm:flex-row gap-4 px-6 pb-6">
                    <Button asChild variant="outline" className="flex-1">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="mr-2 h-4 w-4" />{" "}
                        {t.projects.buttons.source}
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

/*
╔══════════════════════════════════════════════════════╗
║  Desarrollado por: Meyel Córdoba                     ║
║  Portafolio personal — Software & Ciberseguridad     ║
║  Discord: gomitah_ · https://dsc.gg/hyperlumi        ║
╚══════════════════════════════════════════════════════╝
*/
