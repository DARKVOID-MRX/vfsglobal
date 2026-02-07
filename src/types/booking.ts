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
    id: "Visto de procura de trabalho",
    name: "Visto de procura de trabalho",
    description: "Para viagens de procura de trabalho até 90 dias",
    price: "€83",
    duration: "Até 90 dias",
  },
  {
    id: "trabalho",
    name: "Visto de Trabalho",
    description: "Para exercer atividade profissional em Portugal",
    price: "€90",
    duration: "1 ano (renovável)",
  },
  {
    id: "estudante",
    name: "Visto de Estudante",
    description: "Para estudos em instituições portuguesas",
    price: "€75",
    duration: "Duração do curso",
  },
  {
    id: "negocios",
    name: "Visto de Negócios",
    description: "Para reuniões e atividades comerciais",
    price: "€80",
    duration: "Até 90 dias",
  },
  {
    id: "reagrupamento",
    name: "Reagrupamento Familiar",
    description: "Para reunir-se com familiares em Portugal",
    price: "€90",
    duration: "1 ano (renovável)",
  },
];

export const locations = [
  { id: "praia", name: "Praia", address: "Avenida Jorge Barbosa, Praia Shopping (1.º piso)" },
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
