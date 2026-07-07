"use client";

import { useMemo, useState } from "react";
import { commands } from "@/data/manual";
import { CopyButton, Pill } from "./ui";

export function CommandTable() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("Todos");

  const categories = useMemo(() => ["Todos", ...Array.from(new Set(commands.map((c) => c.category)))], []);

  const filtered = commands.filter((c) => {
    const matchesCat = category === "Todos" || c.category === category;
    const q = query.toLowerCase();
    const matchesQuery = !q || c.command.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="🔎 Busca un comando o lo que quieres hacer…"
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900/70 px-4 py-2.5 text-sm text-zinc-200 placeholder-zinc-500 outline-none transition-colors focus:border-amber-500/60 sm:max-w-sm"
        />
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Pill key={c} active={category === c} onClick={() => setCategory(c)}>
              {c}
            </Pill>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-800">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900/80 text-xs uppercase tracking-wider text-zinc-500">
              <th className="px-4 py-3">Comando</th>
              <th className="hidden px-4 py-3 sm:table-cell">Dónde</th>
              <th className="px-4 py-3">Para qué sirve</th>
              <th className="px-2 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/70">
            {filtered.map((c) => (
              <tr key={c.command} className="bg-zinc-950/40 transition-colors hover:bg-zinc-900/50">
                <td className="whitespace-nowrap px-4 py-3 font-mono text-[13px] text-emerald-300">{c.command}</td>
                <td className="hidden px-4 py-3 sm:table-cell">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                      c.where === "CLI"
                        ? "bg-sky-500/15 text-sky-300"
                        : c.where === "Chat"
                          ? "bg-violet-500/15 text-violet-300"
                          : "bg-amber-500/15 text-amber-300"
                    }`}
                  >
                    {c.where === "CLI" ? "Terminal" : c.where === "Chat" ? "En el chat" : "Ambos"}
                  </span>
                </td>
                <td className="px-4 py-3 text-zinc-400">{c.description}</td>
                <td className="px-2 py-3">
                  <CopyButton text={c.command} label="⧉" />
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-zinc-500">
                  No se encontraron comandos para “{query}”. Prueba con otra palabra, o pídeselo a Hermes con tus
                  propias palabras: casi todo funciona sin comandos.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-zinc-500">
        Mostrando {filtered.length} de {commands.length} comandos · Escribe <code className="text-zinc-400">/help</code>{" "}
        dentro de Hermes para ver la lista completa (~50 comandos).
      </p>
    </div>
  );
}
