import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";
export function Footer() {
  return <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="container py-12 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo and Description */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary-foreground p-1">
                <img src={logo} alt="VFS Logo" className="h-full w-full object-contain" />
              </div>
              <div>
                <p className="text-lg font-bold">VFS GLOBAL</p>
                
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
                <span>Avenida Jorge Barbosa, Praia Shopping (1.º piso)</span>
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
          <div className="mb-8">
            <h3 className="font-semibold text-primary-foreground mb-6 text-center">Apoiantes</h3>
            <div className="flex flex-wrap justify-center items-center gap-6">
              <img src="/apoiantes/p1.png" alt="República Portuguesa" className="h-16 object-contain" />
              <img src="/apoiantes/p2.png" alt="Compete 2020" className="h-16 object-contain" />
              <img src="/apoiantes/p3.png" alt="Portugal 2020" className="h-16 object-contain" />
              <img src="/apoiantes/p4.png" alt="União Europeia" className="h-16 object-contain" />
              <img src="/apoiantes/p5.png" alt="AIMA" className="h-16 object-contain" />
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/70">
            <p>© 2026 VFS GLOBAL. Todos os direitos reservados.</p>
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
    </footer>;
}