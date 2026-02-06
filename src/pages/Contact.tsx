import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const contactInfo = [
  {
    icon: MapPin,
    title: "Endereço - Praia",
    lines: ["Rua do Consulado, Platô", "Cidade da Praia, Santiago", "Cabo Verde"],
  },
  {
    icon: MapPin,
    title: "Endereço - Mindelo",
    lines: ["Avenida da Liberdade, 45", "Mindelo, São Vicente", "Cabo Verde"],
  },
  {
    icon: Phone,
    title: "Telefone",
    lines: ["Praia: +238 XXX XXXX", "Mindelo: +238 XXX XXXX"],
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["info@vistoscvpt.cv", "suporte@vistoscvpt.cv"],
  },
  {
    icon: Clock,
    title: "Horário de Atendimento",
    lines: ["Segunda a Sexta: 08:00 - 16:00", "Sábado e Domingo: Encerrado"],
  },
];

const faqs = [
  {
    question: "Quanto tempo demora o processo de visto?",
    answer:
      "O tempo de processamento varia entre 15 a 30 dias úteis, dependendo do tipo de visto e da complexidade do caso.",
  },
  {
    question: "Posso acompanhar o estado do meu pedido?",
    answer:
      "Sim, após o agendamento receberá um número de referência que permite acompanhar o estado do seu pedido por email.",
  },
  {
    question: "É possível reagendar o atendimento?",
    answer:
      "Sim, pode reagendar o seu atendimento com pelo menos 24 horas de antecedência através do nosso email de suporte.",
  },
  {
    question: "O pagamento é reembolsável?",
    answer:
      "As taxas de visto não são reembolsáveis. Por favor, certifique-se de que tem todos os documentos antes de efetuar o pagamento.",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast.success("Mensagem enviada com sucesso!", {
      description: "Responderemos em breve.",
    });

    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-hero py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-foreground/10 border border-primary-foreground/20">
                <MessageSquare className="h-8 w-8 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
              Contacte-nos
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Tem dúvidas sobre o processo de visto? A nossa equipa está
              disponível para ajudar.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Informações de Contacto
                </h2>
                <p className="text-muted-foreground">
                  Entre em contacto connosco através de qualquer um dos canais
                  abaixo. Responderemos o mais breve possível.
                </p>
              </div>

              <div className="grid gap-6">
                {contactInfo.map((info) => (
                  <div
                    key={info.title}
                    className="flex items-start gap-4 p-5 rounded-xl bg-card border-2 border-border"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                      <info.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground mb-1">
                        {info.title}
                      </p>
                      {info.lines.map((line, index) => (
                        <p key={index} className="text-sm text-muted-foreground">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-8 rounded-2xl bg-card border-2 border-border shadow-soft">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Envie uma Mensagem
              </h2>
              <p className="text-muted-foreground mb-6">
                Preencha o formulário abaixo e responderemos em breve.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                      className="h-12 border-2"
                      placeholder="João Silva"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                      className="h-12 border-2"
                      placeholder="joao@email.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Assunto</Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    required
                    className="h-12 border-2"
                    placeholder="Como podemos ajudar?"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Mensagem</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                    className="min-h-[150px] border-2 resize-none"
                    placeholder="Escreva a sua mensagem aqui..."
                  />
                </div>

                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "A enviar..."
                  ) : (
                    <>
                      Enviar Mensagem
                      <Send className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-secondary/50">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Perguntas Frequentes
              </h2>
              <p className="text-muted-foreground">
                Encontre respostas para as perguntas mais comuns sobre o
                processo de visto.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl bg-card border-2 border-border"
                >
                  <h3 className="font-semibold text-foreground mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Pronto para agendar?
            </h2>
            <p className="text-muted-foreground mb-8">
              Comece agora o processo de agendamento do seu visto para Portugal.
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
