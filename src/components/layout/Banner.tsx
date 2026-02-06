import { useState } from "react";
import { X, Info } from "lucide-react";

export function Banner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-accent text-accent-foreground">
      <div className="container py-2.5">
        <div className="flex items-center justify-center gap-3 text-sm">
          <Info className="h-4 w-4 shrink-0" />
          <p className="text-center font-medium">
            <span className="hidden sm:inline">🎉 </span>
            Novos horários disponíveis! Agende já o seu visto para Portugal.
            <span className="hidden md:inline"> Atendimento presencial em Praia e Mindelo.</span>
          </p>
          <button
            onClick={() => setIsVisible(false)}
            className="ml-2 rounded-full p-1 hover:bg-accent-foreground/10 transition-colors shrink-0"
            aria-label="Fechar banner"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
