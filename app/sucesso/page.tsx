"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  Calendar,
  MapPin,
  User,
  FileText,
  Home,
  Clock,
} from "lucide-react";
import { format, parseISO } from "date-fns";
import { pt } from "date-fns/locale";

interface BookingDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  passportNumber: string;
  visaName: string;
  locationName: string;
  locationAddress: string;
  date: string;
  time: string;
  price: string;
}

export default function SuccessPage() {
  const [booking, setBooking] = useState<BookingDetails | null>(null);
  const [referenceNumber] = useState(
    `CV${Date.now().toString().slice(-8).toUpperCase()}`
  );

  useEffect(() => {
    const savedBooking = localStorage.getItem("pendingBooking");
    if (savedBooking) {
      setBooking(JSON.parse(savedBooking));
      localStorage.removeItem("pendingBooking");
    }
  }, []);

  if (!booking) {
    return (
      <Layout>
        <section className="py-20 bg-background min-h-[60vh] flex items-center">
          <div className="container">
            <div className="max-w-xl mx-auto text-center">
              <h1 className="text-2xl font-bold text-foreground mb-4">
                Nenhum agendamento encontrado
              </h1>
              <p className="text-muted-foreground mb-8">
                {"N\u00E3o foi poss\u00EDvel encontrar os detalhes do seu agendamento. Por favor, fa\u00E7a um novo agendamento."}
              </p>
              <Button variant="accent" asChild>
                <Link href="/agendar">Fazer Novo Agendamento</Link>
              </Button>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  const formattedDate = booking.date
    ? format(parseISO(booking.date), "EEEE, d 'de' MMMM 'de' yyyy", {
        locale: pt,
      })
    : "";

  return (
    <Layout>
      <section className="py-12 lg:py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            {/* Success Header */}
            <div className="text-center mb-10 animate-fade-in">
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/20">
                    <CheckCircle2 className="h-10 w-10 text-accent" />
                  </div>
                  <div className="absolute -inset-2 rounded-full border-4 border-accent/30 animate-ping opacity-20" />
                </div>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Agendamento Confirmado!
              </h1>
              <p className="text-lg text-muted-foreground">
                {"O seu pagamento foi processado com sucesso e o agendamento est\u00E1 confirmado."}
              </p>
            </div>

            {/* Reference Number */}
            <div className="mb-8 p-6 rounded-2xl bg-accent/10 border-2 border-accent/30 text-center animate-slide-up">
              <p className="text-sm text-muted-foreground mb-1">
                {"N\u00FAmero de Refer\u00EAncia"}
              </p>
              <p className="text-2xl md:text-3xl font-bold text-accent tracking-wider">
                {referenceNumber}
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                {"Guarde este n\u00FAmero para consultas futuras"}
              </p>
            </div>

            {/* Booking Details */}
            <div className="space-y-6 animate-slide-up">
              {/* Visa Type */}
              <div className="p-6 rounded-xl border-2 border-border bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Tipo de Visto
                    </p>
                    <p className="font-semibold text-foreground">
                      {booking.visaName}
                    </p>
                  </div>
                </div>
              </div>

              {/* Personal Details */}
              <div className="p-6 rounded-xl border-2 border-border bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <p className="font-semibold text-foreground">
                    Dados do Requerente
                  </p>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Nome Completo
                    </p>
                    <p className="font-medium text-foreground">
                      {booking.firstName} {booking.lastName}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Passaporte</p>
                    <p className="font-medium text-foreground">
                      {booking.passportNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium text-foreground">
                      {booking.email}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Telefone</p>
                    <p className="font-medium text-foreground">
                      {booking.phone}
                    </p>
                  </div>
                </div>
              </div>

              {/* Appointment Details */}
              <div className="p-6 rounded-xl border-2 border-border bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <p className="font-semibold text-foreground">
                    Detalhes do Agendamento
                  </p>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-accent mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Local</p>
                      <p className="font-medium text-foreground">
                        {booking.locationName}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {booking.locationAddress}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-accent mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Data e Hora
                      </p>
                      <p className="font-medium text-foreground capitalize">
                        {formattedDate}
                      </p>
                      <p className="text-lg font-bold text-accent">
                        {booking.time}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Important Notes */}
              <div className="p-6 rounded-xl bg-secondary/50 border-2 border-border">
                <h3 className="font-semibold text-foreground mb-4">
                  {"Informa\u00E7\u00F5es Importantes"}
                </h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    {"Recebeu um email de confirma\u00E7\u00E3o com todos os detalhes"}
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    {"Apresente-se 15 minutos antes do hor\u00E1rio agendado"}
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    {"Traga o passaporte original e todos os documentos necess\u00E1rios"}
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    {"Guarde o n\u00FAmero de refer\u00EAncia para consultas futuras"}
                  </li>
                </ul>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" size="lg" asChild>
                <Link href="/documentos">
                  <FileText className="h-4 w-4 mr-2" />
                  {"Ver Documentos Necess\u00E1rios"}
                </Link>
              </Button>
              <Button variant="accent" size="lg" asChild>
                <Link href="/">
                  <Home className="h-4 w-4 mr-2" />
                  {"Voltar ao In\u00EDcio"}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
