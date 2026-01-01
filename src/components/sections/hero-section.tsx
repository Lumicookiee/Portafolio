"use client";

import Image from "next/image";
import { Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const subtitles = [
    "Entusiasta de la IA",
    "Enfoque en Ingeniería de Datos",
    "Backend & APIs",
    "Sistemas y Automatización",
    "Infraestructura y Servidores",
    "Arquitectura de Software",
    "Desarrollo Full Stack",
    "Data & AI Driven Development"
];
const profileImage = PlaceHolderImages.find(p => p.id === 'profile-picture');

const AnimatedSubtitle = () => {
  const [index, setIndex] = useState(0);
  const [currentSubtitle, setCurrentSubtitle] = useState(subtitles[0]);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setIndex((prevIndex) => {
          const newIndex = (prevIndex + 1) % subtitles.length;
          setCurrentSubtitle(subtitles[newIndex]);
          setIsFading(false);
          return newIndex;
        });
      }, 500);
    }, 3000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <h2
      className={cn(
        "text-2xl font-semibold tracking-tight text-primary transition-opacity duration-500 md:text-3xl",
        isFading ? "opacity-0" : "opacity-100"
      )}
    >
      {currentSubtitle}
    </h2>
  );
};

export default function HeroSection() {
  if (!profileImage) return null;
  return (
    <section id="inicio" className="w-full py-24 md:py-32 lg:py-40 bg-background">
      <div className="container grid items-center justify-center gap-12 px-4 text-center md:px-6 lg:grid-cols-2 lg:text-left">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            [ Meyel Cordoba ]
          </h1>
          <AnimatedSubtitle />
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:mx-0">
            Desarrollador de software enfocado en backend, bases de datos y arquitectura de sistemas, con experiencia en aplicaciones web modernas y soluciones escalables.
          </p>
          <div className="flex justify-center gap-4 lg:justify-start">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <a href="#proyectos">Mis Proyectos</a>
            </Button>
            <Button asChild variant="outline" size="icon" aria-label="GitHub">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github />
              </a>
            </Button>
            <Button asChild variant="outline" size="icon" aria-label="LinkedIn">
               <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <Linkedin />
              </a>
            </Button>
          </div>
        </div>
        <div className="relative flex justify-center items-center">
            <div className="relative w-[250px] h-[250px] md:w-[300px] md:h-[300px]">
              <Image
                src={profileImage.imageUrl}
                width={300}
                height={300}
                alt={profileImage.description}
                data-ai-hint={profileImage.imageHint}
                className="rounded-full object-cover border-4 border-primary shadow-2xl"
                priority
              />
              <div className="absolute inset-0 rounded-full border-2 border-primary/50 animate-ping" />
            </div>
        </div>
      </div>
    </section>
  );
}
