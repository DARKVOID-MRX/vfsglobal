"use client";

import { useState } from "react";
import { useBooking } from "@/context/BookingContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronLeft, ChevronRight, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface PersonalDataStepProps {
  onNext: () => void;
  onBack: () => void;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  passportNumber?: string;
  birthDate?: string;
}

export function PersonalDataStep({ onNext, onBack }: PersonalDataStepProps) {
  const { bookingData, updateBookingData } = useBooking();
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case "firstName":
        if (!value.trim()) return "O nome \u00E9 obrigat\u00F3rio";
        if (value.length < 2)
          return "O nome deve ter pelo menos 2 caracteres";
        break;
      case "lastName":
        if (!value.trim()) return "O apelido \u00E9 obrigat\u00F3rio";
        if (value.length < 2)
          return "O apelido deve ter pelo menos 2 caracteres";
        break;
      case "email":
        if (!value.trim()) return "O email \u00E9 obrigat\u00F3rio";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          return "Email inv\u00E1lido";
        break;
      case "phone":
        if (!value.trim()) return "O telefone \u00E9 obrigat\u00F3rio";
        if (!/^[\d\s\-+()]{9,}$/.test(value))
          return "Telefone inv\u00E1lido";
        break;
      case "passportNumber":
        if (!value.trim())
          return "O n\u00FAmero do passaporte \u00E9 obrigat\u00F3rio";
        if (value.length < 6)
          return "N\u00FAmero de passaporte inv\u00E1lido";
        break;
      case "birthDate":
        if (!value) return "A data de nascimento \u00E9 obrigat\u00F3ria";
        const date = new Date(value);
        const today = new Date();
        const age = today.getFullYear() - date.getFullYear();
        if (age < 0 || age > 120)
          return "Data de nascimento inv\u00E1lida";
        break;
    }
    return undefined;
  };

  const handleChange = (name: string, value: string) => {
    updateBookingData({ [name]: value });
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (name: string) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const value = bookingData[name as keyof typeof bookingData] as string;
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validateForm = (): boolean => {
    const fields = [
      "firstName",
      "lastName",
      "email",
      "phone",
      "passportNumber",
      "birthDate",
    ];
    const newErrors: FormErrors = {};
    let isValid = true;

    fields.forEach((field) => {
      const value = bookingData[
        field as keyof typeof bookingData
      ] as string;
      const error = validateField(field, value);
      if (error) {
        newErrors[field as keyof FormErrors] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    setTouched(
      fields.reduce((acc, field) => ({ ...acc, [field]: true }), {})
    );
    return isValid;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onNext();
    }
  };

  const inputClasses = (hasError: boolean) =>
    cn(
      "h-12 bg-background border-2 transition-colors",
      hasError
        ? "border-destructive focus:ring-destructive"
        : "border-border focus:border-accent"
    );

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Dados Pessoais
        </h2>
        <p className="text-muted-foreground">
          {"Preencha os seus dados conforme o passaporte"}
        </p>
      </div>

      <div className="max-w-2xl mx-auto space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="firstName">Nome *</Label>
            <Input
              id="firstName"
              value={bookingData.firstName}
              onChange={(e) => handleChange("firstName", e.target.value)}
              onBlur={() => handleBlur("firstName")}
              className={inputClasses(!!errors.firstName)}
              placeholder="Jo\u00E3o"
            />
            {errors.firstName && (
              <p className="text-sm text-destructive flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.firstName}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="lastName">Apelido *</Label>
            <Input
              id="lastName"
              value={bookingData.lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
              onBlur={() => handleBlur("lastName")}
              className={inputClasses(!!errors.lastName)}
              placeholder="Silva"
            />
            {errors.lastName && (
              <p className="text-sm text-destructive flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.lastName}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            value={bookingData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            className={inputClasses(!!errors.email)}
            placeholder="joao.silva@email.com"
          />
          {errors.email && (
            <p className="text-sm text-destructive flex items-center gap-1">
              <AlertCircle className="h-4 w-4" />
              {errors.email}
            </p>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="phone">Telefone *</Label>
            <Input
              id="phone"
              type="tel"
              value={bookingData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              onBlur={() => handleBlur("phone")}
              className={inputClasses(!!errors.phone)}
              placeholder="+238 5978536"
            />
            {errors.phone && (
              <p className="text-sm text-destructive flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.phone}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="birthDate">Data de Nascimento *</Label>
            <Input
              id="birthDate"
              type="date"
              value={bookingData.birthDate}
              onChange={(e) => handleChange("birthDate", e.target.value)}
              onBlur={() => handleBlur("birthDate")}
              className={inputClasses(!!errors.birthDate)}
            />
            {errors.birthDate && (
              <p className="text-sm text-destructive flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.birthDate}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="passportNumber">
            {"N\u00FAmero do Passaporte *"}
          </Label>
          <Input
            id="passportNumber"
            value={bookingData.passportNumber}
            onChange={(e) =>
              handleChange("passportNumber", e.target.value.toUpperCase())
            }
            onBlur={() => handleBlur("passportNumber")}
            className={inputClasses(!!errors.passportNumber)}
            placeholder="PA123456"
          />
          {errors.passportNumber && (
            <p className="text-sm text-destructive flex items-center gap-1">
              <AlertCircle className="h-4 w-4" />
              {errors.passportNumber}
            </p>
          )}
        </div>

        <div className="pt-6 flex justify-between">
          <Button variant="outline" onClick={onBack}>
            <ChevronLeft className="h-4 w-4 mr-2" />
            Voltar
          </Button>
          <Button variant="accent" onClick={handleSubmit}>
            Continuar
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
