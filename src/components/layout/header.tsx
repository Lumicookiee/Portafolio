"use client";

import Link from "next/link";
import { Menu, Code2 } from "lucide-react";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { FlagCR, FlagUS } from "@/components/ui/flags";

import { useLanguage } from "@/context/language-context";

// navLinks moved inside component for translation capabilities

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const { t, language, setLanguage } = useLanguage();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const navLinks = [
    { href: "#inicio", label: t.nav.home },
    { href: "#educacion", label: t.nav.education },
    { href: "#habilidades", label: t.nav.skills },
    { href: "#proyectos", label: t.nav.projects },
  ];

  const toggleLanguage = () => {
    setLanguage(language === "es" ? "en" : "es");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <div className="flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Code2 className="h-6 w-6 text-primary" />
            <span className="font-bold">Portafolio</span>
          </Link>
          <nav className="hidden gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLanguage}
            className="hidden md:flex font-semibold"
          >
            {language === "es" ? (
              <span className="flex items-center gap-2">
                <FlagUS className="w-5 h-5 rounded-sm overflow-hidden" /> EN
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <FlagCR className="w-5 h-5 rounded-sm overflow-hidden" /> ES
              </span>
            )}
          </Button>

          <div className="flex md:hidden">
            {isClient && (
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Abrir menú</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <nav className="grid gap-6 text-lg font-medium mt-8">
                    <Link href="/" className="flex items-center space-x-2 mb-4">
                      <Code2 className="h-6 w-6 text-primary" />
                      <span className="font-bold">Portafolio</span>
                    </Link>
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-muted-foreground hover:text-foreground"
                        onClick={() => setIsOpen(false)}
                      >
                        {link.label}
                      </Link>
                    ))}
                    <div className="mt-4 pt-4 border-t">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          toggleLanguage();
                          setIsOpen(false);
                        }}
                        className="justify-start w-full px-0 hover:bg-transparent"
                      >
                        {language === "es" ? (
                          <span className="flex items-center gap-2">
                            <FlagUS className="w-5 h-5 rounded-sm overflow-hidden" />{" "}
                            Switch to English
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <FlagCR className="w-5 h-5 rounded-sm overflow-hidden" />{" "}
                            Cambiar a Español
                          </span>
                        )}
                      </Button>
                    </div>
                  </nav>
                </SheetContent>
              </Sheet>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

/*
╔══════════════════════════════════════════════════════╗
║  Desarrollado por: Meyel Córdoba                     ║
║  Portafolio personal — Software & Ciberseguridad     ║
║  Discord: gomitah_ · https://dsc.gg/hyperlumi        ║
╚══════════════════════════════════════════════════════╝
*/
