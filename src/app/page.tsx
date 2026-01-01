import Header from "@/components/layout/header";
import HeroSection from "@/components/sections/hero-section";
import EducationSection from "@/components/sections/education-section";
import SkillsSection from "@/components/sections/skills-section";
import ProjectsSection from "@/components/sections/projects-section";
import Footer from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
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
