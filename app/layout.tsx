import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VFS Global - Agendamento de Vistos para Portugal",
  description:
    "Serviço oficial de agendamento de vistos para cidadãos de Cabo Verde que pretendem viajar para Portugal. Processo simples, rápido e seguro.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" className={inter.className}>
      <body>
        {children}
        <Toaster richColors />
      </body>
    </html>
  );
}
