"use client";

import { useState } from "react";
import { quickstartSteps } from "@/data/manual";
import { CodeBlock } from "./ui";

export function Quickstart() {
  const [done, setDone] = useState<boolean[]>(() => quickstartSteps.map(() => false));
  const completed = done.filter(Boolean).length;
  const pct = Math.round((completed / quickstartSteps.length) * 100);

  return (
    <div>
      <div className="mb-6 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-zinc-300">
            Tu progreso: {completed} de {quickstartSteps.length} pasos
          </span>
          <span className={`font-bold ${pct === 100 ? "text-emerald-400" : "text-amber-400"}`}>
            {pct === 100 ? "🎉 ¡Listo! Ya tienes asistente" : `${pct}%`}
          </span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-zinc-800">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              pct === 100 ? "bg-emerald-500" : "bg-gradient-to-r from-amber-500 to-orange-500"
            }`}
            style={{ width: `${Math.max(pct, 2)}%` }}
          />
        </div>
      </div>

      <ol className="space-y-4">
        {quickstartSteps.map((step, i) => (
          <li
            key={i}
            className={`rounded-xl border p-5 transition-all ${
              done[i] ? "border-emerald-500/30 bg-emerald-500/5" : "border-zinc-800 bg-zinc-900/40"
            }`}
          >
            <div className="flex items-start gap-4">
              <button
                onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
                aria-label={`Marcar paso ${i + 1} como completado`}
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition-all ${
                  done[i]
                    ? "border-emerald-500 bg-emerald-500 text-zinc-950"
                    : "border-zinc-600 text-zinc-400 hover:border-amber-500 hover:text-amber-400"
                }`}
              >
                {done[i] ? "✓" : i + 1}
              </button>
              <div className="min-w-0 flex-1">
                <h4 className={`mb-1 font-semibold ${done[i] ? "text-emerald-300" : "text-zinc-100"}`}>{step.title}</h4>
                <p className="mb-3 text-[14px] leading-relaxed text-zinc-400">{step.detail}</p>
                {step.code && <CodeBlock code={step.code} />}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
