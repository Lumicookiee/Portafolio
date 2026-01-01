"use client";

import Image from "next/image";
import { Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/language-context";
import { FlagCR } from "@/components/ui/flags";

const profileImageUrl = "/images/profile/me.jpg";

const AnimatedSubtitle = ({ words }: { words: string[] }) => {
  const [index, setIndex] = useState(0);
  const [currentSubtitle, setCurrentSubtitle] = useState(words[0]);
  const [isFading, setIsFading] = useState(false);

  // Reset when words change (language change)
  useEffect(() => {
    setCurrentSubtitle(words[0]);
    setIndex(0);
  }, [words]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setIndex((prevIndex) => {
          const newIndex = (prevIndex + 1) % words.length;
          setCurrentSubtitle(words[newIndex]);
          setIsFading(false);
          return newIndex;
        });
      }, 500);
    }, 3000);

    return () => clearInterval(intervalId);
  }, [words]);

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
  const { t } = useLanguage();

  return (
    <section
      id="inicio"
      className="w-full py-24 md:py-32 lg:py-40 bg-background"
    >
      <div className="container grid items-center justify-center gap-12 px-4 text-center md:px-6 lg:grid-cols-2 lg:text-left">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline flex items-center justify-center lg:justify-start gap-4">
            {t.hero.title}{" "}
            <FlagCR className="w-8 h-6 sm:w-10 sm:h-8 rounded-sm shadow-md" />
          </h1>
          <AnimatedSubtitle words={t.hero.subtitles} />
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:mx-0">
            {t.hero.description}
          </p>
          <div className="flex justify-center gap-4 lg:justify-start">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <a href="#proyectos">{t.hero.buttons.projects}</a>
            </Button>
            <Button asChild variant="outline" size="icon" aria-label="GitHub">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github />
              </a>
            </Button>
          </div>
        </div>
        <div className="relative flex justify-center items-center">
          <div className="relative w-[250px] h-[250px] md:w-[300px] md:h-[300px]">
            <Image
              src={profileImageUrl}
              width={300}
              height={300}
              alt="Foto de perfil de Meyel Cordoba"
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

/*
╔══════════════════════════════════════════════════════╗
║  Desarrollado por: Meyel Córdoba                     ║
║  Portafolio personal — Software & Ciberseguridad     ║
║  Discord: gomitah_ · https://dsc.gg/hyperlumi        ║
╚══════════════════════════════════════════════════════╝
*/
