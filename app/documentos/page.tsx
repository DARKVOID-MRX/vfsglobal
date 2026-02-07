"use client";

import { Layout } from "@/components/layout/Layout";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  FileText,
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
      "Passaporte v\u00E1lido (m\u00EDnimo 6 meses)",
      "Formul\u00E1rio de pedido de visto preenchido",
      "2 fotografias tipo passe recentes",
      "Comprovativo de alojamento em Portugal",
      "Comprovativo de meios de subsist\u00EAncia",
      "Seguro de viagem v\u00E1lido",
      "Bilhete de avi\u00E3o (ida e volta)",
      "Extrato banc\u00E1rio dos \u00FAltimos 3 meses",
    ],
  },
  {
    id: "trabalho",
    name: "Visto de Trabalho",
    icon: Briefcase,
    documents: [
      "Passaporte v\u00E1lido (m\u00EDnimo 6 meses)",
      "Formul\u00E1rio de pedido de visto preenchido",
      "2 fotografias tipo passe recentes",
      "Contrato de trabalho ou promessa de contrato",
      "Parecer do IEFP (se aplic\u00E1vel)",
      "Certificado de registo criminal",
      "Seguro de sa\u00FAde",
      "Comprovativo de habilita\u00E7\u00F5es",
      "Curr\u00EDculo atualizado",
    ],
  },
  {
    id: "estudante",
    name: "Visto de Estudante",
    icon: GraduationCap,
    documents: [
      "Passaporte v\u00E1lido (m\u00EDnimo 6 meses)",
      "Formul\u00E1rio de pedido de visto preenchido",
      "2 fotografias tipo passe recentes",
      "Carta de aceita\u00E7\u00E3o da institui\u00E7\u00E3o de ensino",
      "Comprovativo de pagamento de propinas",
      "Comprovativo de alojamento",
      "Seguro de sa\u00FAde escolar",
      "Comprovativo de meios de subsist\u00EAncia",
      "Certificado de habilita\u00E7\u00F5es",
    ],
  },
  {
    id: "negocios",
    name: "Visto de Neg\u00F3cios",
    icon: Building2,
    documents: [
      "Passaporte v\u00E1lido (m\u00EDnimo 6 meses)",
      "Formul\u00E1rio de pedido de visto preenchido",
      "2 fotografias tipo passe recentes",
      "Carta-convite da empresa portuguesa",
      "Comprovativo de atividade empresarial",
      "Reserva de hotel ou alojamento",
      "Seguro de viagem",
      "Bilhete de avi\u00E3o (ida e volta)",
      "Extrato banc\u00E1rio",
    ],
  },
  {
    id: "reagrupamento",
    name: "Reagrupamento Familiar",
    icon: Users,
    documents: [
      "Passaporte v\u00E1lido (m\u00EDnimo 6 meses)",
      "Formul\u00E1rio de pedido de visto preenchido",
      "2 fotografias tipo passe recentes",
      "Certid\u00E3o de nascimento/casamento",
      "Autoriza\u00E7\u00E3o de resid\u00EAncia do familiar em Portugal",
      "Comprovativo de meios de subsist\u00EAncia",
      "Comprovativo de alojamento adequado",
      "Certificado de registo criminal",
      "Seguro de sa\u00FAde",
    ],
  },
];

const generalInfo = [
  {
    title: "Prazo de Validade",
    description:
      "Todos os documentos devem ter menos de 3 meses de emiss\u00E3o, exceto quando indicado.",
    type: "info",
  },
  {
    title: "Tradu\u00E7\u00E3o Juramentada",
    description:
      "Documentos em l\u00EDngua estrangeira devem ser traduzidos para portugu\u00EAs por tradutor certificado.",
    type: "info",
  },
  {
    title: "C\u00F3pias Autenticadas",
    description:
      "Apresente os documentos originais juntamente com c\u00F3pias para certifica\u00E7\u00E3o.",
    type: "warning",
  },
  {
    title: "Documentos Adicionais",
    description:
      "O oficial consular pode solicitar documentos adicionais durante o processo.",
    type: "warning",
  },
];

export default function DocumentsPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-hero py-16 lg:py-20 relative overflow-hidden">
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-foreground/10 border border-primary-foreground/20">
                <FileText className="h-8 w-8 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
              {"Documentos Necess\u00E1rios"}
            </h1>
            <p className="text-lg text-primary-foreground/80">
              {"Lista completa de documentos exigidos para cada tipo de visto. Prepare tudo com anteced\u00EAncia para agilizar o seu processo."}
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
                        {visa.documents.length} {"documentos necess\u00E1rios"}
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
              {"J\u00E1 tem todos os documentos?"}
            </h2>
            <p className="text-muted-foreground mb-8">
              {"Agende o seu atendimento agora e inicie o processo de obten\u00E7\u00E3o do seu visto para Portugal."}
            </p>
            <Button variant="accent" size="lg" asChild>
              <Link href="/agendar">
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
