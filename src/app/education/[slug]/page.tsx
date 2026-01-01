import { educationData } from "@/data/education";
import EducationDetailContent from "@/components/features/education-detail-content";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function EducationDetailPage(props: Props) {
  const params = await props.params;
  const { slug } = params;

  return <EducationDetailContent slug={slug} />;
}

export async function generateStaticParams() {
  return educationData.map((item) => ({
    slug: item.slug,
  }));
}

/*
╔══════════════════════════════════════════════════════╗
║  Desarrollado por: Meyel Córdoba                     ║
║  Portafolio personal — Software & Ciberseguridad     ║
║  Discord: gomitah_ · https://dsc.gg/hyperlumi        ║
╚══════════════════════════════════════════════════════╝
*/
