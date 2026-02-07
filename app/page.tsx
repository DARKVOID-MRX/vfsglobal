"use client";

import Link from "next/link";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  FileText,
  Clock,
  Shield,
  ArrowRight,
  Globe,
} from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "Agendamento Online",
    description:
      "Marque o seu atendimento de forma r\u00E1pida e conveniente, 24 horas por dia.",
  },
  {
    icon: Clock,
    title: "Processo R\u00E1pido",
    description:
      "Procedimento simplificado para otimizar o seu tempo e garantir efici\u00EAncia.",
  },
  {
    icon: Shield,
    title: "Seguro e Confi\u00E1vel",
    description:
      "Pagamentos seguros e dados protegidos com as melhores pr\u00E1ticas de seguran\u00E7a.",
  },
  {
    icon: FileText,
    title: "Documenta\u00E7\u00E3o Clara",
    description:
      "Lista completa de documentos necess\u00E1rios para cada tipo de visto.",
  },
];

const steps = [
  {
    number: "01",
    title: "Escolha o Tipo de Visto",
    description:
      "Selecione o visto adequado \u00E0 sua viagem: turismo, trabalho, estudos ou neg\u00F3cios.",
  },
  {
    number: "02",
    title: "Preencha os Dados",
    description:
      "Insira as suas informa\u00E7\u00F5es pessoais conforme o passaporte.",
  },
  {
    number: "03",
    title: "Agende o Atendimento",
    description:
      "Escolha a data, hora e local mais conveniente para si.",
  },
  {
    number: "04",
    title: "Efetue o Pagamento",
    description:
      "Pague de forma segura e receba a confirma\u00E7\u00E3o por email.",
  },
];

const stats = [
  { value: "50K+", label: "Vistos Processados" },
  { value: "98%", label: "Taxa de Aprova\u00E7\u00E3o" },
  { value: "24h", label: "Resposta M\u00E9dia" },
  { value: "2", label: "Centros de Atendimento" },
];

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-hero overflow-hidden">
        <div className="container relative py-20 lg:py-32">
          <div className="max-w-3xl mx-auto text-center text-primary">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground text-sm font-medium mb-6 animate-fade-in">
              <Globe className="h-4 w-4" />
              {"Servi\u00E7o Oficial de Vistos"}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6 leading-tight animate-slide-up lg:text-7xl text-balance">
              Agende o seu Visto para Portugal
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto animate-slide-up">
              {"Processo simples, r\u00E1pido e seguro. Marque o seu atendimento online e realize o seu sonho de viajar para Portugal."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Button variant="hero" size="xl" asChild>
                <Link href="/agendar">
                  Agendar Agora
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <Link href="/documentos">Ver Documentos</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="hsl(210, 20%, 98%)"
            />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-background">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-accent mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              {"Por que escolher o agendamento online?"}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {"Oferecemos um servi\u00E7o completo e profissional para tornar o processo de obten\u00E7\u00E3o do seu visto o mais simples poss\u00EDvel."}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group p-6 rounded-2xl bg-card border-2 border-border hover:border-accent/50 hover:shadow-soft-lg transition-all duration-300"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent mb-4 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-16 lg:py-24 bg-secondary/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Como Funciona
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {"Em apenas 4 passos simples, pode agendar o seu atendimento para solicitar o visto para Portugal."}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="text-6xl font-bold text-accent/20 mb-4">
                  {step.number}
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {step.description}
                </p>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 right-0 w-full h-0.5 bg-border -z-10 translate-x-1/2" />
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="accent" size="lg" asChild>
              <Link href="/agendar">
                {"Come\u00E7ar Agendamento"}
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-hero relative overflow-hidden">
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              {"Pronto para come\u00E7ar?"}
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              {"Agende o seu atendimento agora e d\u00EA o primeiro passo para a sua viagem a Portugal."}
            </p>
            <Button variant="hero" size="xl" asChild>
              <Link href="/agendar">
                Agendar Visto Agora
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
