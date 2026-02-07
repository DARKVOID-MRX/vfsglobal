"use client";

import { useState } from "react";
import { useBooking } from "@/context/BookingContext";
import { locations, availableTimes } from "@/types/booking";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format, isWeekend } from "date-fns";
import { pt } from "date-fns/locale";

interface AppointmentStepProps {
  onNext: () => void;
  onBack: () => void;
}

export function AppointmentStep({ onNext, onBack }: AppointmentStepProps) {
  const { bookingData, updateBookingData } = useBooking();
  const [errors, setErrors] = useState<{
    location?: string;
    date?: string;
    time?: string;
  }>({});

  const handleLocationSelect = (locationId: string) => {
    updateBookingData({ location: locationId });
    setErrors((prev) => ({ ...prev, location: undefined }));
  };

  const handleDateSelect = (date: Date | undefined) => {
    updateBookingData({ date, time: "" });
    setErrors((prev) => ({ ...prev, date: undefined }));
  };

  const handleTimeSelect = (time: string) => {
    updateBookingData({ time });
    setErrors((prev) => ({ ...prev, time: undefined }));
  };

  const validateAndProceed = () => {
    const newErrors: typeof errors = {};

    if (!bookingData.location) {
      newErrors.location = "Selecione um local";
    }
    if (!bookingData.date) {
      newErrors.date = "Selecione uma data";
    }
    if (!bookingData.time) {
      newErrors.time = "Selecione um hor\u00E1rio";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onNext();
  };

  // Only allow dates between March 9-12, 2026 (excluding weekends)
  const disabledDays = (date: Date) => {
    const startDate = new Date(2026, 2, 9); // March 9, 2026
    const endDate = new Date(2026, 2, 12); // March 12, 2026

    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(23, 59, 59, 999);
    date.setHours(0, 0, 0, 0);

    return date < startDate || date > endDate || isWeekend(date);
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Escolha Data e Local
        </h2>
        <p className="text-muted-foreground">
          {"Selecione o local e hor\u00E1rio mais conveniente"}
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Location Selection */}
        <div className="space-y-4">
          <Label className="text-base font-semibold flex items-center gap-2">
            <MapPin className="h-5 w-5 text-accent" />
            Local de Atendimento
          </Label>
          <div className="grid gap-4 md:grid-cols-2">
            {locations.map((location) => {
              const isSelected = bookingData.location === location.id;
              return (
                <button
                  key={location.id}
                  onClick={() => handleLocationSelect(location.id)}
                  className={cn(
                    "p-5 rounded-xl border-2 text-left transition-all duration-200",
                    isSelected
                      ? "border-accent bg-accent/5 shadow-soft"
                      : "border-border bg-card hover:border-accent/50"
                  )}
                >
                  <p className="font-semibold text-foreground">
                    {location.name}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {location.address}
                  </p>
                </button>
              );
            })}
          </div>
          {errors.location && (
            <p className="text-sm text-destructive flex items-center gap-1">
              <AlertCircle className="h-4 w-4" />
              {errors.location}
            </p>
          )}
        </div>

        {/* Date and Time Selection */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Calendar */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">
              Data do Agendamento
            </Label>
            <div className="p-4 rounded-xl border-2 border-border bg-card">
              <Calendar
                mode="single"
                selected={bookingData.date}
                onSelect={handleDateSelect}
                disabled={disabledDays}
                locale={pt}
                className="pointer-events-auto"
                fromDate={new Date(2026, 2, 9)}
                toDate={new Date(2026, 2, 12)}
              />
            </div>
            {errors.date && (
              <p className="text-sm text-destructive flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.date}
              </p>
            )}
          </div>

          {/* Time Slots */}
          <div className="space-y-4">
            <Label className="text-base font-semibold flex items-center gap-2">
              <Clock className="h-5 w-5 text-accent" />
              {"Hor\u00E1rio Dispon\u00EDvel"}
              {bookingData.date && (
                <span className="text-sm font-normal text-muted-foreground ml-2">
                  ({format(bookingData.date, "dd/MM/yyyy")})
                </span>
              )}
            </Label>
            {bookingData.date ? (
              <div className="grid grid-cols-3 gap-3">
                {availableTimes.map((time) => {
                  const isSelected = bookingData.time === time;
                  return (
                    <button
                      key={time}
                      onClick={() => handleTimeSelect(time)}
                      className={cn(
                        "py-3 px-4 rounded-lg border-2 font-medium transition-all duration-200",
                        isSelected
                          ? "border-accent bg-accent text-accent-foreground"
                          : "border-border bg-card hover:border-accent/50 text-foreground"
                      )}
                    >
                      {time}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex items-center justify-center h-48 rounded-xl border-2 border-dashed border-border bg-muted/50">
                <p className="text-muted-foreground">
                  {"Selecione uma data para ver os hor\u00E1rios"}
                </p>
              </div>
            )}
            {errors.time && (
              <p className="text-sm text-destructive flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.time}
              </p>
            )}
          </div>
        </div>

        <div className="pt-6 flex justify-between">
          <Button variant="outline" onClick={onBack}>
            <ChevronLeft className="h-4 w-4 mr-2" />
            Voltar
          </Button>
          <Button variant="accent" onClick={validateAndProceed}>
            Continuar
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
