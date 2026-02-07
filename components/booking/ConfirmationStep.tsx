"use client";

import { useRouter } from "next/navigation";
import { useBooking } from "@/context/BookingContext";
import { visaTypes, locations } from "@/types/booking";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ExternalLink,
  User,
  Calendar,
  MapPin,
  CreditCard,
  FileText,
} from "lucide-react";
import { format } from "date-fns";
import { pt } from "date-fns/locale";

interface ConfirmationStepProps {
  onBack: () => void;
}

const STRIPE_PAYMENT_LINK = "https://buy.stripe.com/bJe9AVdr808c2PqefMenS02";

export function ConfirmationStep({ onBack }: ConfirmationStepProps) {
  const { bookingData } = useBooking();
  const router = useRouter();

  const selectedVisa = visaTypes.find((v) => v.id === bookingData.visaType);
  const selectedLocation = locations.find(
    (l) => l.id === bookingData.location
  );

  const handlePayment = () => {
    // Store booking data in localStorage for the success page
    localStorage.setItem(
      "pendingBooking",
      JSON.stringify({
        ...bookingData,
        date: bookingData.date?.toISOString(),
        visaName: selectedVisa?.name,
        locationName: selectedLocation?.name,
        locationAddress: selectedLocation?.address,
        price: selectedVisa?.price,
      })
    );

    // Redirect to Stripe payment
    window.location.href = STRIPE_PAYMENT_LINK;
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Confirmar Agendamento
        </h2>
        <p className="text-muted-foreground">
          {"Reveja os seus dados antes de prosseguir para o pagamento"}
        </p>
      </div>

      <div className="max-w-2xl mx-auto space-y-6">
        {/* Visa Type Card */}
        <div className="p-6 rounded-xl border-2 border-border bg-card space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tipo de Visto</p>
              <p className="font-semibold text-foreground">
                {selectedVisa?.name}
              </p>
            </div>
          </div>
        </div>

        {/* Personal Data Card */}
        <div className="p-6 rounded-xl border-2 border-border bg-card space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <User className="h-5 w-5 text-primary" />
            </div>
            <p className="font-semibold text-foreground">Dados Pessoais</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm text-muted-foreground">Nome Completo</p>
              <p className="font-medium text-foreground">
                {bookingData.firstName} {bookingData.lastName}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium text-foreground">
                {bookingData.email}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Telefone</p>
              <p className="font-medium text-foreground">
                {bookingData.phone}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Passaporte</p>
              <p className="font-medium text-foreground">
                {bookingData.passportNumber}
              </p>
            </div>
          </div>
        </div>

        {/* Appointment Details Card */}
        <div className="p-6 rounded-xl border-2 border-border bg-card space-y-4">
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
                  {selectedLocation?.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {selectedLocation?.address}
                </p>
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Data e Hora</p>
              <p className="font-medium text-foreground">
                {bookingData.date &&
                  format(
                    bookingData.date,
                    "EEEE, d 'de' MMMM 'de' yyyy",
                    { locale: pt }
                  )}
              </p>
              <p className="text-lg font-bold text-accent">
                {bookingData.time}
              </p>
            </div>
          </div>
        </div>

        {/* Payment Card */}
        <div className="p-6 rounded-xl border-2 border-accent bg-accent/5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                <CreditCard className="h-5 w-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total a Pagar</p>
                <p className="text-2xl font-bold text-foreground">
                  {selectedVisa?.price}
                </p>
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            {"O pagamento \u00E9 processado de forma segura atrav\u00E9s do Stripe. Ap\u00F3s a confirma\u00E7\u00E3o do pagamento, receber\u00E1 um email com os detalhes do seu agendamento."}
          </p>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-between">
          <Button
            variant="outline"
            onClick={onBack}
            className="order-2 sm:order-1"
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Voltar
          </Button>
          <Button
            variant="hero"
            size="lg"
            onClick={handlePayment}
            className="order-1 sm:order-2"
          >
            Pagar e Confirmar
            <ExternalLink className="h-4 w-4 ml-2" />
          </Button>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          {"Ao clicar em \"Pagar e Confirmar\", ser\u00E1 redirecionado para uma p\u00E1gina de pagamento segura."}
        </p>
      </div>
    </div>
  );
}
