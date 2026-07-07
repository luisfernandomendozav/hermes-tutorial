"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { PersonaId, personas } from "@/data/manual";

interface PersonaCtx {
  personaId: PersonaId;
  setPersonaId: (id: PersonaId) => void;
}

const Ctx = createContext<PersonaCtx>({ personaId: "secretaria", setPersonaId: () => {} });

export function PersonaProvider({ children }: { children: ReactNode }) {
  const [personaId, setPersonaId] = useState<PersonaId>("secretaria");
  return <Ctx.Provider value={{ personaId, setPersonaId }}>{children}</Ctx.Provider>;
}

export function usePersona() {
  const { personaId, setPersonaId } = useContext(Ctx);
  const persona = personas.find((p) => p.id === personaId)!;
  return { persona, personaId, setPersonaId };
}

export function PersonaSwitcher({ compact = false }: { compact?: boolean }) {
  const { personaId, setPersonaId } = usePersona();
  return (
    <div className="flex flex-wrap gap-2">
      {personas.map((p) => {
        const active = p.id === personaId;
        return (
          <button
            key={p.id}
            onClick={() => setPersonaId(p.id)}
            className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-all ${
              active
                ? "border-amber-500/70 bg-amber-500/15 text-amber-200 shadow-[0_0_22px_-6px_rgba(245,158,11,0.55)]"
                : "border-zinc-700/80 bg-zinc-900/60 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200"
            }`}
          >
            <span className="text-base">{p.emoji}</span>
            {compact ? p.shortLabel : p.label}
          </button>
        );
      })}
    </div>
  );
}

export function PersonaBanner() {
  const { persona } = usePersona();
  return (
    <div className="rounded-xl border border-amber-500/25 bg-gradient-to-r from-amber-500/10 to-transparent px-4 py-3 text-sm leading-relaxed text-amber-100/90">
      <span className="mr-1.5">{persona.emoji}</span>
      <strong className="text-amber-200">{persona.label}:</strong> {persona.description}
    </div>
  );
}
