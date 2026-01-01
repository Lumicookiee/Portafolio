"use client";
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { BrainCircuit, Database, Palette } from "lucide-react";
import { useLanguage } from "@/context/language-context";

const backendIcons = [
  <svg
    key="node"
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className="h-10 w-10 fill-[#339933]"
  >
    <title>Node.js</title>
    <path d="M12.091 19.333c-3.899 0-4.664-2.92-4.664-4.225s.765-4.225 4.664-4.225c3.899 0 4.664 2.92 4.664 4.225s-.765 4.225-4.664 4.225zm-.21-1.722h.383c2.462 0 3.125-1.527 3.125-2.503 0-.976-.663-2.503-3.125-2.503h-.383c-2.461 0-3.124 1.527-3.124 2.503 0 .976.663 2.503 3.124 2.503zm1.63-7.765l-.36-2.15-2.31.385.36 2.15 2.31-.385zm2.464 6.74L13.56 3.7l-2.03.344 2.414 13.93 2.03-.344zM8.33 16.03l-1.942-3.364-1.942 3.364h-2.13L4.73 12 2.316 7.97h2.13l1.942 3.364L8.33 7.97h2.13L7.874 12l2.414 4.03H8.33zm13.354-8.06h-2.13l-4.356 7.544V7.97h-1.9v8.06h2.13l4.356-7.544v7.544h1.9V7.97z" />
  </svg>,
  <svg
    key="python"
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className="h-10 w-10"
  >
    <title>Python</title>
    <g>
      <path
        d="M12 24a12 12 0 1 1 0-24 12 12 0 0 1 0 24zm-2.4-7.2V12h4.8c1.32 0 2.4 1.08 2.4 2.4s-1.08 2.4-2.4 2.4h-4.8zm0-7.2V4.8h7.2v2.4c0 1.32-1.08 2.4-2.4 2.4H9.6z"
        fill="#3776AB"
      />
      <path
        d="M 9.6 16.8 L 9.6 12 L 14.4 12 C 15.72 12 16.8 13.08 16.8 14.4 C 16.8 15.72 15.72 16.8 14.4 16.8 L 9.6 16.8 Z M 9.6 9.6 L 9.6 4.8 L 16.8 4.8 L 16.8 7.2 C 16.8 8.52 15.72 9.6 14.4 9.6 L 9.6 9.6 Z"
        fill="#FFD43B"
      />
      <path
        d="M15.1,11.3H9.6V8.9a.7.7,0,0,1,.7-.7h4.1a.7.7,0,0,1,.7.7Z"
        fill="#fff"
      />
      <path
        d="M14.4,15.1H9.6v-2.4h4.8a.7.7,0,0,1,.7.7.7.7,0,0,1-.7.7Z"
        fill="#fff"
      />
    </g>
  </svg>,
  <svg
    key="api"
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className="h-10 w-10 fill-current"
  >
    <title>API</title>
    <path d="M10 12c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-4 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm8 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-4-8c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
  </svg>,
  <svg
    key="auto"
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-10 w-10"
  >
    <title>Automation</title>
    <path d="M19.31 16.31a2.33 2.33 0 0 0-3.62 0l-1.38 1.38a2.33 2.33 0 0 0 0 3.62l1.38 1.38a2.33 2.33 0 0 0 3.62 0l1.38-1.38a2.33 2.33 0 0 0 0-3.62zM4.69 7.69a2.33 2.33 0 0 0 3.62 0l1.38-1.38a2.33 2.33 0 0 0 0-3.62L8.31 1.31a2.33 2.33 0 0 0-3.62 0L3.31 2.69a2.33 2.33 0 0 0 0 3.62z" />
    <path d="m15.69 8.31-7.38 7.38" />
  </svg>,
];

const frontendIcons = [
  <svg
    key="react"
    role="img"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
    className="h-10 w-10 text-[#61DAFB]"
  >
    <title>React</title>
    <circle cx="12" cy="12" r="2.5" />
    <ellipse cx="12" cy="12" rx="11" ry="4.2" />
    <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(120 12 12)" />
  </svg>,
  <svg
    key="next"
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className="h-10 w-10 fill-current"
  >
    <title>Next.js</title>
    <path d="M12 0A12 12 0 1 0 24 12 12 12 0 0 0 12 0zm6.925 18.925L10.36 9.444h-.34v5.278H8.39V7.11h2.009l8.243 9.153h.321V7.11h1.63v11.815h-1.668z" />
  </svg>,
  <svg
    key="ts"
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className="h-10 w-10"
  >
    <title>TypeScript</title>
    <path
      d="M1.5 0 h21 l-1.915 21.518L11.995 24l-8.58-2.482L1.5 0z"
      fill="#007acc"
    />
    <path d="M12 21.594l6.93-1.983L20.465 3H12V21.594z" fill="#3178c6" />
    <path
      d="M12.015 13.93H8.383l-.248-2.78h4.128V8.347H4.55l.412 4.62h6.805v2.78H4.96l.495 5.56L12 21.592V13.93z"
      fill="#fff"
    />
    <path
      d="M12.015 13.93v-2.78h3.38l.221-2.464h-3.6v-2.8h6.58l-.203 2.277L17.18 19.61l-5.163 1.98V13.93z"
      fill="#fff"
    />
  </svg>,
  <Palette key="ui" className="h-10 w-10 text-primary" />,
];

const dataIcons = [
  <svg
    key="sql"
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className="h-10 w-10 fill-[#336791]"
  >
    <title>PostgreSQL</title>
    <path d="M12.002 24.004c-6.626 0-12-5.372-12-12s5.374-12 12-12c6.628 0 12 5.373 12 12s-5.372 12-12 12zM5.908 5.15H8.62v13.7h-2.71zm3.89 0h2.953c2.25 0 3.792.674 4.887 2.023 1.096 1.348 1.645 3.164 1.645 5.446 0 2.282-.55 4.098-1.645 5.447-1.095 1.349-2.638 2.023-4.888 2.023H9.798zm2.628 2.62h.398c1.348 0 2.45-.448 3.303-1.347.854-.9 1.28-2.094 1.28-3.582s-.426-2.682-1.28-3.582c-.854-.9-1.955-1.348-3.304-1.348h-.396z" />
  </svg>,
  <svg
    key="linux"
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className="h-10 w-10 fill-[#FCC624]"
  >
    <title>Linux</title>
    <path d="M12,24A12,12,0,1,0,0,12,12,12,0,0,0,12,24M7.22,12.78a.5.5,0,0,1,.91.4,4.4,4.4,0,0,0,3.31,3.41,4.28,4.28,0,0,0,4.22-1.4.5.5,0,0,1,.84.53,5.25,5.25,0,0,1-8.52-3.34M15.53,5.32a.5.5,0,0,1,.5.86,4.5,4.5,0,0,0-2,3,.5.5,0,0,1-1,.06,5.5,5.5,0,0,1,2.5-3.92M9.25,8.19A.5.5,0,0,1,10,8.5a1.85,1.85,0,0,0,2,1.83,1.8,1.8,0,0,0,1.82-1.54.5.5,0,0,1,1,.13,2.8,2.8,0,0,1-5.06-.55,.5.5,0,0,1,.24-.37" />
  </svg>,
  <svg
    key="sec"
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-10 w-10"
  >
    <title>Security</title>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>,
  <svg
    key="infra"
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-10 w-10"
  >
    <title>Infrastructure</title>
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
    <line x1="6" y1="6" x2="6.01" y2="6" />
    <line x1="6" y1="18" x2="6.01" y2="18" />
  </svg>,
];

const SkillCarousel = ({
  skills,
  icons,
}: {
  skills: { name: string }[];
  icons: React.ReactNode[];
}) => {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  return (
    <Carousel
      plugins={[plugin.current]}
      className="w-full"
      opts={{
        align: "start",
        loop: true,
      }}
    >
      <CarouselContent>
        {[...skills, ...skills, ...skills].map((skill, index) => (
          <CarouselItem
            key={index}
            className="basis-1/2 md:basis-1/4 lg:basis-1/6"
          >
            <div className="p-1">
              <div className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg bg-background/50 h-28">
                <div className="h-10 w-10 text-primary grayscale-[50%] transition-all group-hover:grayscale-0">
                  {icons[index % icons.length]}
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  {skill.name}
                </span>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

export default function SkillsSection() {
  const { t } = useLanguage();

  return (
    <section id="habilidades" className="w-full py-24 md:py-32 bg-secondary/30">
      <div className="container flex flex-col items-center justify-center space-y-4 text-center">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            {t.skills.title}
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            {t.skills.description}
          </p>
        </div>
      </div>
      <div className="container px-4 md:px-6 mt-12 space-y-12">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight mb-4 flex items-center justify-center gap-2">
            <BrainCircuit className="w-6 h-6 text-primary" />{" "}
            {t.skills.sections.backend}
          </h3>
          <SkillCarousel skills={t.skills.items.backend} icons={backendIcons} />
        </div>
        <div>
          <h3 className="text-2xl font-semibold tracking-tight mb-4 flex items-center justify-center gap-2">
            <Palette className="w-6 h-6 text-primary" />{" "}
            {t.skills.sections.frontend}
          </h3>
          <SkillCarousel
            skills={t.skills.items.frontend}
            icons={frontendIcons}
          />
        </div>
        <div>
          <h3 className="text-2xl font-semibold tracking-tight mb-4 flex items-center justify-center gap-2">
            <Database className="w-6 h-6 text-primary" />{" "}
            {t.skills.sections.data}
          </h3>
          <SkillCarousel skills={t.skills.items.data} icons={dataIcons} />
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
