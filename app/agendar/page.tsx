"use client";

import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { StepIndicator } from "@/components/booking/StepIndicator";
import { VisaTypeStep } from "@/components/booking/VisaTypeStep";
import { PersonalDataStep } from "@/components/booking/PersonalDataStep";
import { AppointmentStep } from "@/components/booking/AppointmentStep";
import { ConfirmationStep } from "@/components/booking/ConfirmationStep";
import { BookingProvider } from "@/context/BookingContext";

const steps = [
  { title: "Tipo de Visto", description: "Escolha o visto" },
  { title: "Dados Pessoais", description: "Suas informa\u00E7\u00F5es" },
  { title: "Agendamento", description: "Data e local" },
  { title: "Confirma\u00E7\u00E3o", description: "Revise e pague" },
];

function BookingContent() {
  const [currentStep, setCurrentStep] = useState(1);

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <VisaTypeStep onNext={handleNext} />;
      case 2:
        return <PersonalDataStep onNext={handleNext} onBack={handleBack} />;
      case 3:
        return <AppointmentStep onNext={handleNext} onBack={handleBack} />;
      case 4:
        return <ConfirmationStep onBack={handleBack} />;
      default:
        return null;
    }
  };

  return (
    <Layout>
      <section className="py-8 lg:py-12 bg-background min-h-[calc(100vh-4rem)]">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <StepIndicator
              currentStep={currentStep}
              totalSteps={steps.length}
              steps={steps}
            />

            <div className="bg-card rounded-2xl border-2 border-border p-6 lg:p-10 shadow-soft">
              {renderStep()}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default function BookingPage() {
  return (
    <BookingProvider>
      <BookingContent />
    </BookingProvider>
  );
}
