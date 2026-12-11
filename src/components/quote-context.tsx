"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

type QuoteState = {
  pack: string;
  setPack: (id: string) => void;
  /** Cambia el paquete, lleva al formulario y hace parpadear el selector. */
  choosePack: (id: string) => void;
  pulse: number;
};

const QuoteContext = createContext<QuoteState | null>(null);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [pack, setPack] = useState("");
  const [pulse, setPulse] = useState(0);

  const choosePack = useCallback((id: string) => {
    setPack(id);
    setPulse((p) => p + 1);
    document.getElementById("reservar")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <QuoteContext.Provider value={{ pack, setPack, choosePack, pulse }}>{children}</QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote debe usarse dentro de <QuoteProvider>");
  return ctx;
}
