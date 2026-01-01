"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export default function EducationSection() {
  const { t } = useLanguage();

  return (
    <section id="educacion" className="w-full py-24 md:py-32 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              {t.education.title}
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {t.education.description}
            </p>
          </div>
        </div>
        <div className="mx-auto flex flex-wrap max-w-5xl justify-center gap-6 py-12">
          {t.education.items.map((item, index) => {
            return (
              <Card
                key={index}
                className="flex flex-col w-full max-w-sm overflow-hidden hover:shadow-lg hover:shadow-primary/20 transition-shadow duration-300"
              >
                <CardHeader className="flex flex-row items-center gap-4">
                  <Image
                    src={item.logoUrl}
                    alt={`${item.institution} logo`}
                    width={40}
                    height={40}
                    className="rounded-lg object-contain"
                  />
                  <div>
                    <CardTitle className="text-lg">{item.degree}</CardTitle>
                    <CardDescription>{item.institution}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col flex-grow justify-between">
                  <div className="flex items-center text-sm text-muted-foreground mb-4">
                    <Award className="mr-2 h-4 w-4" />
                    <span>{item.year}</span>
                  </div>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={`/education/${item.slug}`}>
                      {t.education.viewCredential}
                    </Link>
                  </Button>
                </CardContent>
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
