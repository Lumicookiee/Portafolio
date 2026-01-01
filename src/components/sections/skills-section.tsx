"use client";

import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const skills = [
    { name: 'React', icon: <svg role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"><title>React</title><circle cx="12" cy="12" r="2.5"/><ellipse cx="12" cy="12" rx="11" ry="4.2"/><ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(120 12 12)"/></svg> },
    { name: 'Next.js', icon: <svg role="img" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><title>Next.js</title><path d="M9.13,3.47,4,9.6V15H6.25V10.75l4-4.83V21h2.5V3.47H9.13Zm11.37,3V21H18V6.47h2.5Z"/></svg> },
    { name: 'TypeScript', icon: <svg role="img" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><title>TypeScript</title><path d="M1.5 0h21l-1.91 21H3.41L1.5 0zm19.9 2.5L19.3 6H6.1L4.6 2.5h16.8zM7 8.5h2.2l-.4 2.2H7L7 8.5zm3.8 0h2.1l-.4 2.2h-2.1l.4-2.2zm3.8 0h2.2l-.4 2.2h-1.8l.0-2.2zM7.5 13.2h8.9l-.4 2.1H8.9l-1.4-2.1z"/></svg> },
    { name: 'Node.js', icon: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Node.js</title><path d="M11.39.43L.11 6.54c-.2.12-.29.38-.29.61v12.7c0 .23.09.49.29.61l11.28 6.11c.2.12.45.12.65 0l11.28-6.11c.2-.12.29-.38.29-.61V7.15c0-.23-.09-.49-.29-.61L12.04.43a.66.66 0 00-.65 0z" fill="currentColor"/></svg> },
    { name: 'Python', icon: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Python</title><path d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12zM9.516 6.007c0-.25.043-.458.13-.625.086-.166.215-.25.388-.25h4.18c.24 0 .43.08.573.238.143.158.215.365.215.617 0 .25-.07.46-.215.626a.71.71 0 0 1-.573.248h-1.42c-1.22 0-2.23.23-3.03.68-.8.45-1.198 1.1-1.198 1.94v.85c0 .73.18 1.3.54 1.71.36.41.83.615 1.41.615h.92v-2.07h2.09c1.22 0 2.23-.23 3.03-.68.8-.45 1.2-1.1 1.2-1.94V8.4c0-.7-.16-1.27-.47-1.7-.31-.43-.72-.644-1.22-.644H12.9v2.07h-2.09c-.25 0-.458-.088-.625-.263a.85.85 0 0 1-.25-.618zm4.968 11.986c0 .25-.043.458-.13.625-.086-.166-.215-.25-.388-.25h-4.18c-.24 0-.43-.08-.573-.238-.143-.158-.215-.365-.215-.617 0-.25.07-.46.215-.626a.71.71 0 0 1 .573-.248h1.42c1.22 0 2.23-.23 3.03-.68.8-.45 1.198-1.1-1.198-1.94v-.85c0-.73-.18-1.3-.54-1.71-.36-.41-.83-.615-1.41-.615h-.92v2.07h-2.09c-1.22 0-2.23.23-3.03.68-.8.45-1.2 1.1-1.2 1.94v.85c0 .7.16 1.27.47 1.7.31.43.72.644 1.22.644H11.1v-2.07h2.09c.25 0 .458.088.625.263a.85.85 0 0 1 .25.618z" fill="currentColor"/></svg> },
    { name: 'Docker', icon: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Docker</title><path d="M23.2.09C18.6-1.21 11.83.33 6.64 1.27c-3.46.6-4.57 2.37-4.57 5.79v6.52c0 3.19 1.12 5.21 4.56 5.78 3.51.58 10.43 2.1 14.93.8 2.07-.6 3.25-2.23 3.25-4.88V6.82c-.01-4.9-3.24-6.13-6.61-6.73zm-3.3 3.22h.58c.32 0 .58.26.58.58v.58c0 .32-.26.58-.58.58h-.58c-.32 0-.58-.26-.58-.58v-.58c0-.32.26-.58.58-.58zm-1.16 0h.58c.32 0 .58.26.58.58v.58c0 .32-.26.58-.58.58h-.58c-.32 0-.58-.26-.58-.58v-.58c0-.32.26-.58.58-.58zm-1.16 0h.58c.32 0 .58.26.58.58v.58c0 .32-.26.58-.58.58h-.58c-.32 0-.58-.26-.58-.58v-.58c0-.32.26-.58.58-.58zm-1.17 0h.58c.32 0 .58.26.58.58v.58c0 .32-.26.58-.58.58h-.58c-.32 0-.58-.26-.58-.58v-.58c0-.32.26-.58.58-.58zm-1.16 0h.58c.32 0 .58.26.58.58v.58c0 .32-.26.58-.58.58h-.58c-.32 0-.58-.26-.58-.58v-.58c0-.32.26-.58.58-.58zm-1.74 2.33h.58c.32 0 .58.26.58.58v.58c0 .32-.26.58-.58.58h-.58c-.32 0-.58-.26-.58-.58v-.58c0-.32.26-.58.58-.58zm-1.16 0h.58c.32 0 .58.26.58.58v.58c0 .32-.26.58-.58.58h-.58c-.32 0-.58-.26-.58-.58v-.58c0-.32.26-.58.58-.58zm-1.16 0h.58c.32 0 .58.26.58.58v.58c0 .32-.26.58-.58.58h-.58c-.32 0-.58-.26-.58-.58v-.58c0-.32.26-.58.58-.58zm-1.75 2.33h.58c.32 0 .58.26.58.58v.58c0 .32-.26.58-.58.58h-.58c-.32 0-.58-.26-.58-.58v-.58c0-.32.26-.58.58-.58zm-1.16 0h.58c.32 0 .58.26.58.58v.58c0 .32-.26.58-.58.58h-.58c-.32 0-.58-.26-.58-.58v-.58c0-.32.26-.58.58-.58zm-1.16 0h.58c.32 0 .58.26.58.58v.58c0 .32-.26.58-.58.58h-.58c-.32 0-.58-.26-.58-.58v-.58c0-.32.26-.58.58-.58zm-1.75 2.32h.58c.32 0 .58.26.58.58v.58c0 .32-.26.58-.58.58h-.58c-.32 0-.58-.26-.58-.58v-.58c0-.32.26-.58.58-.58zm-1.16 0h.58c.32 0 .58.26.58.58v.58c0 .32-.26.58-.58.58h-.58c-.32 0-.58-.26-.58-.58v-.58c0-.32.26-.58.58-.58zm-2.33 2.33H7.68c.32 0 .58.26.58.58v.58c0 .32-.26.58-.58.58H7.1c-.32 0-.58-.26-.58-.58v-.58c0-.32.26-.58.58-.58z" fill="currentColor"/></svg> },
];

const duplicatedSkills = [...skills, ...skills, ...skills, ...skills];

export default function SkillsSection() {
    const plugin = React.useRef(
        Autoplay({ delay: 2000, stopOnInteraction: false, stopOnMouseEnter: true })
    );
    
    return (
        <section id="habilidades" className="w-full py-24 md:py-32 bg-background">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Habilidades y Tecnologías</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Un vistazo a las herramientas y tecnologías que uso para dar vida a mis proyectos.
                        </p>
                    </div>
                </div>
                <div className="py-12">
                    <Carousel
                        plugins={[plugin.current]}
                        opts={{
                            align: "start",
                            loop: true,
                        }}
                        className="w-full"
                    >
                        <CarouselContent>
                            {duplicatedSkills.map((skill, index) => (
                                <CarouselItem key={index} className="basis-1/3 md:basis-1/4 lg:basis-1/6">
                                    <div className="p-1">
                                        <div className="flex flex-col items-center justify-center gap-2 rounded-lg bg-card p-4 aspect-square transition-all duration-300 hover:bg-muted hover:-translate-y-2 group">
                                            <div className="h-12 w-12 text-muted-foreground group-hover:text-primary transition-colors">
                                                {skill.icon}
                                            </div>
                                            <span className="text-sm font-medium text-center text-muted-foreground group-hover:text-foreground transition-colors">{skill.name}</span>
                                        </div>
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                    </Carousel>
                </div>
            </div>
        </section>
    );
}
