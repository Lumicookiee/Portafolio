"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Download,
  ShieldCheck,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { useLanguage } from "@/context/language-context";

type Props = {
  slug: string;
};

export default function EducationDetailContent({ slug }: Props) {
  const { t } = useLanguage();

  // Buscar el item en las traducciones usando el slug
  const educationItem = t.education.items.find((item) => item.slug === slug);

  if (!educationItem) {
    notFound();
  }

  // Helper para asegurar que los campos opcionales existan antes de renderizar
  const hasLearningOutcomes =
    educationItem.learningOutcomes && educationItem.learningOutcomes.length > 0;
  const hasTopics = educationItem.topics && educationItem.topics.length > 0;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="w-full py-24 md:py-32">
          <div className="container px-4 md:px-6">
            <div className="max-w-3xl mx-auto">
              <div className="mb-8">
                <Button asChild variant="outline">
                  <Link
                    href="/#educacion"
                    className="inline-flex items-center gap-2"
                  >
                    <ArrowLeft />
                    {t.education.details.back}
                  </Link>
                </Button>
              </div>
              <div className="flex flex-col md:flex-row items-start gap-8">
                <div className="flex-shrink-0">
                  <Image
                    src={educationItem.logoUrl}
                    alt={`${educationItem.institution} logo`}
                    width={80}
                    height={80}
                    className="rounded-xl object-contain border p-2"
                  />
                </div>
                <div className="flex-grow">
                  <h1 className="text-3xl md:text-4xl font-bold font-headline">
                    {educationItem.degree}
                  </h1>
                  <p className="text-lg md:text-xl text-muted-foreground mt-1">
                    {educationItem.institution}
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{educationItem.year}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-primary" />
                      <span>{t.education.details.professionalCert}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 space-y-8">
                <div>
                  <h2 className="text-2xl font-semibold font-headline flex items-center gap-3">
                    <BookOpen className="text-primary" />{" "}
                    {t.education.details.description}
                  </h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    {educationItem.longDescription}
                  </p>
                </div>
                {hasLearningOutcomes && (
                  <div>
                    <h2 className="text-2xl font-semibold font-headline mb-4">
                      {t.education.details.outcomes}
                    </h2>
                    <ul className="grid gap-3 sm:grid-cols-1">
                      {educationItem.learningOutcomes?.map((outcome, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 text-muted-foreground"
                        >
                          <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {hasTopics && (
                  <div>
                    <h2 className="text-2xl font-semibold font-headline">
                      {t.education.details.topics}
                    </h2>
                    <div className="mt-4 flex flex-wrap gap-3">
                      {educationItem.topics?.map((topic, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="text-base px-4 py-2"
                        >
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-8 border-t">
                  <h2 className="text-2xl font-semibold font-headline mb-6">
                    {t.education.details.credential}
                  </h2>
                  <div className="bg-muted/30 rounded-xl p-6 border">
                    <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                      <ShieldCheck className="h-5 w-5 text-primary" />
                      {t.education.details.certificate}: {educationItem.degree}
                    </h3>

                    {educationItem.certificateImage && (
                      <div className="relative aspect-video w-full max-w-3xl mx-auto overflow-hidden rounded-xl border shadow-sm bg-background mb-6">
                        <Image
                          src={educationItem.certificateImage}
                          alt={`${t.education.details.certificate} ${educationItem.degree}`}
                          fill
                          className="object-contain"
                        />
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      {educationItem.courseUrl && (
                        <Button
                          asChild
                          variant="default"
                          className="w-full sm:w-auto"
                        >
                          <a
                            href={educationItem.courseUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="mr-2 h-4 w-4" />
                            {t.education.details.view}
                          </a>
                        </Button>
                      )}
                      {educationItem.certificateFile && (
                        <Button
                          asChild
                          variant="outline"
                          className="w-full sm:w-auto"
                        >
                          <a
                            href={educationItem.certificateFile}
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Download className="mr-2 h-4 w-4" />
                            {t.education.details.download}
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

/*
╔══════════════════════════════════════════════════════╗
║  Desarrollado por: Meyel Córdoba                     ║
║  Portafolio personal — Software & Ciberseguridad     ║
║  Discord: gomitah_ · https://dsc.gg/hyperlumi        ║
╚══════════════════════════════════════════════════════╝
*/
