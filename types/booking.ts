export interface BookingData {
  // Step 1: Visa Type
  visaType: string;
  
  // Step 2: Personal Data
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  passportNumber: string;
  birthDate: string;
  nationality: string;
  
  // Step 3: Appointment
  location: string;
  date: Date | undefined;
  time: string;
}

export const visaTypes = [
  {
    id: "trabalho",
    name: "Visto de Trabalho",
    description: "Para exercer atividade profissional em Portugal",
    price: "\u20AC44,10",
    duration: "1 ano (renov\u00E1vel)",
  },
  {
    id: "procura-trabalho",
    name: "Visto de Procura de Trabalho",
    description: "Para viagens de procura de trabalho at\u00E9 90 dias",
    price: "\u20AC44,10",
    duration: "At\u00E9 90 dias",
  },
  {
    id: "estudante",
    name: "Visto de Estudo/Estudante",
    description: "Para estudos em institui\u00E7\u00F5es portuguesas",
    price: "\u20AC44,10",
    duration: "Dura\u00E7\u00E3o do curso",
  },
  {
    id: "turismo",
    name: "Visto de Turismo",
    description: "Para viagens de turismo at\u00E9 90 dias",
    price: "\u20AC44,10",
    duration: "At\u00E9 90 dias",
  },
];

export const locations = [
  { id: "praia", name: "Praia", address: "Avenida Jorge Barbosa, Praia Shopping (1.\u00BA piso)" },
  { id: "mindelo", name: "Mindelo", address: "Avenida da Liberdade, 45" },
];

export const availableTimes = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
];
