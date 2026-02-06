import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="container py-12 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo and Description */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary-foreground p-1">
                <img src={logo} alt="VFS Logo" className="h-full w-full object-contain" />
              </div>
              <div>
                <p className="text-lg font-bold">VFS Cabo Verde</p>
                <p className="text-xs text-primary-foreground/70">Agendamento de Vistos</p>
              </div>
            </Link>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Serviço oficial de agendamento de vistos para cidadãos de Cabo Verde que pretendem viajar para Portugal.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2.5 text-sm text-primary-foreground/80">
              <li>
                <Link to="/" className="hover:text-primary-foreground transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/agendar" className="hover:text-primary-foreground transition-colors">
                  Agendar Visto
                </Link>
              </li>
              <li>
                <Link to="/documentos" className="hover:text-primary-foreground transition-colors">
                  Documentos Necessários
                </Link>
              </li>
              <li>
                <Link to="/contactos" className="hover:text-primary-foreground transition-colors">
                  Contactos
                </Link>
              </li>
            </ul>
          </div>

          {/* Visa Types */}
          <div>
            <h3 className="font-semibold mb-4">Tipos de Visto</h3>
            <ul className="space-y-2.5 text-sm text-primary-foreground/80">
              <li>Visto de Turismo</li>
              <li>Visto de Trabalho</li>
              <li>Visto de Estudante</li>
              <li>Visto de Negócios</li>
              <li>Reagrupamento Familiar</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contactos</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>Rua do Consulado, Praia, Cabo Verde</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+238 XXX XXXX</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0" />
                <span>info@vfscaboverde.cv</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/70">
            <p>© 2024 VFS Cabo Verde. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <Link to="#" className="hover:text-primary-foreground transition-colors">
                Política de Privacidade
              </Link>
              <Link to="#" className="hover:text-primary-foreground transition-colors">
                Termos de Serviço
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
