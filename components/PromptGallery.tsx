"use client";

import { promptCategories } from "@/data/manual";
import { usePersona, PersonaSwitcher, PersonaBanner } from "./PersonaContext";
import { PromptCard } from "./ui";

export function PromptGallery() {
  const { personaId } = usePersona();

  return (
    <div>
      <div className="mb-4">
        <PersonaSwitcher />
      </div>
      <div className="mb-6">
        <PersonaBanner />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {promptCategories.map((cat) => {
          const ex = cat.examples[personaId];
          return (
            <div key={cat.category}>
              <p className="mb-2 text-sm font-semibold text-zinc-300">
                <span className="mr-1.5">{cat.icon}</span>
                {cat.category}
              </p>
              <PromptCard title={ex.title} prompt={ex.prompt} note={ex.note} />
            </div>
          );
        })}
      </div>
      <p className="mt-5 text-sm leading-relaxed text-zinc-500">
        ✂️ Todos los ejemplos son plantillas: cópialos con el botón, cambia los datos entre corchetes por los tuyos y
        pégaselos a Hermes. Entre más contexto le des (nombres, montos, fechas, tono), mejor será el resultado.
      </p>
    </div>
  );
}
