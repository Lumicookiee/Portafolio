"use client";

import { Code2 } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="border-t">
      <div className="container flex items-center justify-between py-6 md:h-20 md:py-0">
        <div className="flex items-center gap-2">
          <Code2 className="h-5 w-5 text-primary" />
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Meyel Cordoba. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}

/*
╔══════════════════════════════════════════════════════╗
║  Desarrollado por: Meyel Córdoba                     ║
║  Portafolio personal — Software & Ciberseguridad     ║
║  Discord: gomitah_ · https://dsc.gg/hyperlumi        ║
╚══════════════════════════════════════════════════════╝
*/
