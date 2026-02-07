"use client";

import { useBooking } from "@/context/BookingContext";
import { visaTypes } from "@/types/booking";
import { Check, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface VisaTypeStepProps {
  onNext: () => void;
}

export function VisaTypeStep({ onNext }: VisaTypeStepProps) {
  const { bookingData, updateBookingData } = useBooking();

  const handleSelect = (visaId: string) => {
    updateBookingData({ visaType: visaId });
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Selecione o Tipo de Visto
        </h2>
        <p className="text-muted-foreground">
          {"Escolha o tipo de visto adequado \u00E0 sua viagem"}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visaTypes.map((visa) => {
          const isSelected = bookingData.visaType === visa.id;
          return (
            <button
              key={visa.id}
              onClick={() => handleSelect(visa.id)}
              className={cn(
                "relative p-6 rounded-xl border-2 text-left transition-all duration-200 hover:shadow-soft-lg group",
                isSelected
                  ? "border-accent bg-accent/5 shadow-soft-lg"
                  : "border-border bg-card hover:border-accent/50"
              )}
            >
              {isSelected && (
                <div className="absolute top-4 right-4 flex h-6 w-6 items-center justify-center rounded-full bg-accent">
                  <Check className="h-4 w-4 text-accent-foreground" />
                </div>
              )}
              <h3 className="font-semibold text-foreground mb-2">
                {visa.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {visa.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-lg font-bold text-accent">{visa.price}</p>
                  <p className="text-xs text-muted-foreground">
                    {visa.duration}
                  </p>
                </div>
                <ChevronRight
                  className={cn(
                    "h-5 w-5 transition-transform",
                    isSelected
                      ? "text-accent"
                      : "text-muted-foreground group-hover:translate-x-1"
                  )}
                />
              </div>
            </button>
          );
        })}
      </div>

      {bookingData.visaType && (
        <div className="mt-8 flex justify-end animate-slide-up">
          <button
            onClick={onNext}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-accent-foreground shadow-accent transition-all hover:opacity-90 hover:-translate-y-0.5"
          >
            Continuar
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
