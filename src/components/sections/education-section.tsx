import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, GraduationCap } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const educationData = [
  {
    institution: "Universidad de la Tecnología",
    logoId: "institution-1",
    degree: "Grado en Ingeniería de Software",
    year: "2018 - 2022",
    credentialUrl: "#",
    type: "degree"
  },
  {
    institution: "CertiPro Academy",
    logoId: "institution-2",
    degree: "Certificación Profesional en Cloud",
    year: "2023",
    credentialUrl: "#",
    type: "cert"
  },
  {
    institution: "Data Masters",
    logoId: "institution-3",
    degree: "Especialización en Big Data",
    year: "2024",
    credentialUrl: "#",
    type: "cert"
  },
];

export default function EducationSection() {
  return (
    <section id="educacion" className="w-full py-24 md:py-32 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Educación y Certificaciones</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Formación académica y certificaciones profesionales que respaldan mis competencias en desarrollo de software y sistemas.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
          {educationData.map((item, index) => {
            const logo = PlaceHolderImages.find(p => p.id === item.logoId);
            return (
              <Card key={index} className="flex flex-col overflow-hidden hover:shadow-lg hover:shadow-primary/20 transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center gap-4">
                  {logo && (
                    <Image
                      src={logo.imageUrl}
                      alt={`${item.institution} logo`}
                      data-ai-hint={logo.imageHint}
                      width={40}
                      height={40}
                      className="rounded-lg object-contain"
                    />
                  )}
                  <div>
                    <CardTitle className="text-lg">{item.degree}</CardTitle>
                    <CardDescription>{item.institution}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col flex-grow justify-between">
                    <div className="flex items-center text-sm text-muted-foreground mb-4">
                        {item.type === 'degree' ? <GraduationCap className="mr-2 h-4 w-4" /> : <Award className="mr-2 h-4 w-4" />}
                        <span>{item.year}</span>
                    </div>
                  <Button asChild variant="outline" className="w-full">
                    <a href={item.credentialUrl} target="_blank" rel="noopener noreferrer">
                      Ver Credencial
                    </a>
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
