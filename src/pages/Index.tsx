import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  FileText,
  Clock,
  Shield,
  CheckCircle2,
  ArrowRight,
  Globe,
  Users,
  MapPin,
} from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "Agendamento Online",
    description: "Marque o seu atendimento de forma rápida e conveniente, 24 horas por dia.",
  },
  {
    icon: Clock,
    title: "Processo Rápido",
    description: "Procedimento simplificado para otimizar o seu tempo e garantir eficiência.",
  },
  {
    icon: Shield,
    title: "Seguro e Confiável",
    description: "Pagamentos seguros e dados protegidos com as melhores práticas de segurança.",
  },
  {
    icon: FileText,
    title: "Documentação Clara",
    description: "Lista completa de documentos necessários para cada tipo de visto.",
  },
];

const steps = [
  {
    number: "01",
    title: "Escolha o Tipo de Visto",
    description: "Selecione o visto adequado à sua viagem: turismo, trabalho, estudos ou negócios.",
  },
  {
    number: "02",
    title: "Preencha os Dados",
    description: "Insira as suas informações pessoais conforme o passaporte.",
  },
  {
    number: "03",
    title: "Agende o Atendimento",
    description: "Escolha a data, hora e local mais conveniente para si.",
  },
  {
    number: "04",
    title: "Efetue o Pagamento",
    description: "Pague de forma segura e receba a confirmação por email.",
  },
];

const stats = [
  { value: "50K+", label: "Vistos Processados" },
  { value: "98%", label: "Taxa de Aprovação" },
  { value: "24h", label: "Resposta Média" },
  { value: "2", label: "Centros de Atendimento" },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-hero overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="container relative py-20 lg:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground text-sm font-medium mb-6 animate-fade-in">
              <Globe className="h-4 w-4" />
              Serviço Oficial de Vistos Cabo Verde - Portugal
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight animate-slide-up">
              Agende o seu Visto para Portugal
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto animate-slide-up">
              Processo simples, rápido e seguro. Marque o seu atendimento online
              e realize o seu sonho de viajar para Portugal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Button variant="hero" size="xl" asChild>
                <Link to="/agendar">
                  Agendar Agora
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/documentos">Ver Documentos</Link>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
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
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Por que escolher o nosso serviço?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Oferecemos um serviço completo e profissional para tornar o processo
              de obtenção do seu visto o mais simples possível.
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
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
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
              Em apenas 4 passos simples, pode agendar o seu atendimento para
              solicitar o visto para Portugal.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="text-6xl font-bold text-accent/20 mb-4">
                  {step.number}
                </div>
                <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 right-0 w-full h-0.5 bg-border -z-10 translate-x-1/2" />
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="accent" size="lg" asChild>
              <Link to="/agendar">
                Começar Agendamento
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Centros de Atendimento
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Temos centros de atendimento nas principais cidades de Cabo Verde
              para melhor servi-lo.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 max-w-3xl mx-auto">
            <div className="p-6 rounded-2xl bg-card border-2 border-border hover:border-accent/50 hover:shadow-soft-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Praia</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Rua do Consulado, Platô
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Segunda a Sexta: 08:00 - 16:00
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-card border-2 border-border hover:border-accent/50 hover:shadow-soft-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Mindelo</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Avenida da Liberdade, 45
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Segunda a Sexta: 08:00 - 16:00
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Pronto para começar?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Agende o seu atendimento agora e dê o primeiro passo para a sua
              viagem a Portugal.
            </p>
            <Button variant="hero" size="xl" asChild>
              <Link to="/agendar">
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
