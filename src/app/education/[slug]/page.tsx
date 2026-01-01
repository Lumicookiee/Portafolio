import { educationData } from "@/data/education";
import { notFound } from "next/navigation";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, Calendar, Download, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

type Props = {
  params: {
    slug: string;
  };
};

export default function EducationDetailPage({ params }: Props) {
  const { slug } = params;
  const educationItem = educationData.find((item) => item.slug === slug);

  if (!educationItem) {
    notFound();
  }

  const logo = PlaceHolderImages.find(p => p.id === educationItem.logoId);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="w-full py-24 md:py-32">
          <div className="container px-4 md:px-6">
            <div className="max-w-3xl mx-auto">
              <div className="mb-8">
                <Button asChild variant="outline">
                    <Link href="/#educacion" className="inline-flex items-center gap-2">
                        <ArrowLeft />
                        Volver a Educación
                    </Link>
                </Button>
              </div>
              <div className="flex flex-col md:flex-row items-start gap-8">
                {logo && (
                  <div className="flex-shrink-0">
                    <Image
                      src={logo.imageUrl}
                      alt={`${educationItem.institution} logo`}
                      data-ai-hint={logo.imageHint}
                      width={80}
                      height={80}
                      className="rounded-xl object-contain border p-2"
                    />
                  </div>
                )}
                <div className="flex-grow">
                  <h1 className="text-3xl md:text-4xl font-bold font-headline">{educationItem.degree}</h1>
                  <p className="text-lg md:text-xl text-muted-foreground mt-1">{educationItem.institution}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{educationItem.year}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-primary" />
                        <span>Certificación Profesional</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-12 space-y-8">
                <div>
                  <h2 className="text-2xl font-semibold font-headline flex items-center gap-3"><BookOpen className="text-primary"/> Descripción</h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    {educationItem.longDescription}
                  </p>
                </div>
                <div>
                  <h2 className="text-2xl font-semibold font-headline">Temas Cubiertos</h2>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {educationItem.topics.map((topic, index) => (
                      <Badge key={index} variant="secondary" className="text-base px-4 py-2">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

               <div className="mt-12 flex justify-center gap-4">
                    <Button asChild>
                        <a href={educationItem.credentialUrl} target="_blank" rel="noopener noreferrer">
                           Ver Credencial Externa
                        </a>
                    </Button>
                    <Button asChild variant="outline">
                        <a href={educationItem.credentialUrl} download>
                           <Download className="mr-2 h-4 w-4" />
                           Descargar Título
                        </a>
                    </Button>
                </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export async function generateStaticParams() {
    return educationData.map((item) => ({
      slug: item.slug,
    }));
  }
