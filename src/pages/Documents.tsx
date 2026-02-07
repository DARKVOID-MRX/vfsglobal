import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  FileText,
  Download,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Plane,
  Briefcase,
  GraduationCap,
  Building2,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const visaDocuments = [
  {
    id: "Visto de procura de trabalho",
    name: "Visto de procura de trabalho",
    icon: Plane,
    documents: [
      "Passaporte válido (mínimo 6 meses)",
      "Formulário de pedido de visto preenchido",
      "2 fotografias tipo passe recentes",
      "Comprovativo de alojamento em Portugal",
      "Comprovativo de meios de subsistência",
      "Seguro de viagem válido",
      "Bilhete de avião (ida e volta)",
      "Extrato bancário dos últimos 3 meses",
    ],
  },
  {
    id: "trabalho",
    name: "Visto de Trabalho",
    icon: Briefcase,
    documents: [
      "Passaporte válido (mínimo 6 meses)",
      "Formulário de pedido de visto preenchido",
      "2 fotografias tipo passe recentes",
      "Contrato de trabalho ou promessa de contrato",
      "Parecer do IEFP (se aplicável)",
      "Certificado de registo criminal",
      "Seguro de saúde",
      "Comprovativo de habilitações",
      "Currículo atualizado",
    ],
  },
  {
    id: "estudante",
    name: "Visto de Estudante",
    icon: GraduationCap,
    documents: [
      "Passaporte válido (mínimo 6 meses)",
      "Formulário de pedido de visto preenchido",
      "2 fotografias tipo passe recentes",
      "Carta de aceitação da instituição de ensino",
      "Comprovativo de pagamento de propinas",
      "Comprovativo de alojamento",
      "Seguro de saúde escolar",
      "Comprovativo de meios de subsistência",
      "Certificado de habilitações",
    ],
  },
  {
    id: "negocios",
    name: "Visto de Negócios",
    icon: Building2,
    documents: [
      "Passaporte válido (mínimo 6 meses)",
      "Formulário de pedido de visto preenchido",
      "2 fotografias tipo passe recentes",
      "Carta-convite da empresa portuguesa",
      "Comprovativo de atividade empresarial",
      "Reserva de hotel ou alojamento",
      "Seguro de viagem",
      "Bilhete de avião (ida e volta)",
      "Extrato bancário",
    ],
  },
  {
    id: "reagrupamento",
    name: "Reagrupamento Familiar",
    icon: Users,
    documents: [
      "Passaporte válido (mínimo 6 meses)",
      "Formulário de pedido de visto preenchido",
      "2 fotografias tipo passe recentes",
      "Certidão de nascimento/casamento",
      "Autorização de residência do familiar em Portugal",
      "Comprovativo de meios de subsistência",
      "Comprovativo de alojamento adequado",
      "Certificado de registo criminal",
      "Seguro de saúde",
    ],
  },
];

const generalInfo = [
  {
    title: "Prazo de Validade",
    description:
      "Todos os documentos devem ter menos de 3 meses de emissão, exceto quando indicado.",
    type: "info",
  },
  {
    title: "Tradução Juramentada",
    description:
      "Documentos em língua estrangeira devem ser traduzidos para português por tradutor certificado.",
    type: "info",
  },
  {
    title: "Cópias Autenticadas",
    description:
      "Apresente os documentos originais juntamente com cópias para certificação.",
    type: "warning",
  },
  {
    title: "Documentos Adicionais",
    description:
      "O oficial consular pode solicitar documentos adicionais durante o processo.",
    type: "warning",
  },
];

export default function Documents() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-hero py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-foreground/10 border border-primary-foreground/20">
                <FileText className="h-8 w-8 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
              Documentos Necessários
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Lista completa de documentos exigidos para cada tipo de visto.
              Prepare tudo com antecedência para agilizar o seu processo.
            </p>
          </div>
        </div>
      </section>

      {/* General Info */}
      <section className="py-12 bg-secondary/30">
        <div className="container">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {generalInfo.map((info) => (
              <div
                key={info.title}
                className={cn(
                  "p-5 rounded-xl border-2",
                  info.type === "warning"
                    ? "bg-accent/5 border-accent/30"
                    : "bg-card border-border"
                )}
              >
                <div className="flex items-start gap-3">
                  {info.type === "warning" ? (
                    <AlertCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-semibold text-foreground text-sm mb-1">
                      {info.title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {info.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents by Visa Type */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container">
          <div className="space-y-8">
            {visaDocuments.map((visa) => (
              <div
                key={visa.id}
                className="rounded-2xl border-2 border-border bg-card overflow-hidden hover:border-accent/30 transition-colors"
              >
                <div className="p-6 lg:p-8 bg-secondary/30 border-b border-border">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      <visa.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-foreground">
                        {visa.name}
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {visa.documents.length} documentos necessários
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6 lg:p-8">
                  <ul className="grid gap-3 md:grid-cols-2">
                    {visa.documents.map((doc, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-foreground">{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-secondary/50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Já tem todos os documentos?
            </h2>
            <p className="text-muted-foreground mb-8">
              Agende o seu atendimento agora e inicie o processo de obtenção do
              seu visto para Portugal.
            </p>
            <Button variant="accent" size="lg" asChild>
              <Link to="/agendar">
                Agendar Atendimento
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
