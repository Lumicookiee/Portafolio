import { Code2 } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t">
      <div className="container flex items-center justify-between py-6 md:h-20 md:py-0">
        <div className="flex items-center gap-2">
            <Code2 className="h-5 w-5 text-primary"/>
            <p className="text-sm text-muted-foreground">
                &copy; {currentYear} Meyel Cordoba. Todos los derechos reservados.
            </p>
        </div>
      </div>
    </footer>
  );
}
