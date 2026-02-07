"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { BookingData } from "@/types/booking";

interface BookingContextType {
  bookingData: BookingData;
  updateBookingData: (data: Partial<BookingData>) => void;
  resetBooking: () => void;
}

const initialBookingData: BookingData = {
  visaType: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  passportNumber: "",
  birthDate: "",
  nationality: "Cabo Verde",
  location: "",
  date: undefined,
  time: "",
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookingData, setBookingData] =
    useState<BookingData>(initialBookingData);

  const updateBookingData = (data: Partial<BookingData>) => {
    setBookingData((prev) => ({ ...prev, ...data }));
  };

  const resetBooking = () => {
    setBookingData(initialBookingData);
  };

  return (
    <BookingContext.Provider
      value={{ bookingData, updateBookingData, resetBooking }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return context;
}
