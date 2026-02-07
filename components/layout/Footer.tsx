import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="container py-12 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo and Description */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground text-primary font-bold text-sm">
                VFS
              </div>
              <div>
                <p className="text-lg font-bold">VFS GLOBAL</p>
              </div>
            </Link>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              {"Servi\u00E7o oficial de agendamento de vistos para cidad\u00E3os de Cabo Verde que pretendem viajar para Portugal."}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Links R\u00E1pidos</h3>
            <ul className="space-y-2.5 text-sm text-primary-foreground/80">
              <li>
                <Link href="/" className="hover:text-primary-foreground transition-colors">
                  {"In\u00EDcio"}
                </Link>
              </li>
              <li>
                <Link href="/agendar" className="hover:text-primary-foreground transition-colors">
                  Agendar Visto
                </Link>
              </li>
              <li>
                <Link href="/documentos" className="hover:text-primary-foreground transition-colors">
                  {"Documentos Necess\u00E1rios"}
                </Link>
              </li>
              <li>
                <Link href="/contactos" className="hover:text-primary-foreground transition-colors">
                  Contactos
                </Link>
              </li>
            </ul>
          </div>

          {/* Visa Types */}
          <div>
            <h3 className="font-semibold mb-4">Tipos de Visto</h3>
            <ul className="space-y-2.5 text-sm text-primary-foreground/80">
              <li>Visto de Procura trabalho</li>
              <li>Visto de Trabalho</li>
              <li>Visto de Estudante</li>
              <li>Visto de Turismo</li>
              <li>Reagrupamento Familiar</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contactos</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>{"Avenida Jorge Barbosa, Praia Shopping (1.\u00BA piso)"}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+238 5978536</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0" />
                <span>info@vfsgobalcv.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/70">
            <p>{"© 2026 VFS GLOBAL. Todos os direitos reservados."}</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-primary-foreground transition-colors">
                {"Pol\u00EDtica de Privacidade"}
              </Link>
              <Link href="#" className="hover:text-primary-foreground transition-colors">
                {"Termos de Servi\u00E7o"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
