"use client";

import { ReactNode, useState } from "react";

export function CopyButton({ text, label = "Copiar" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          /* clipboard no disponible */
        }
      }}
      className={`shrink-0 rounded-md border px-2.5 py-1 text-xs font-medium transition-all ${
        copied
          ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-400"
          : "border-zinc-700 bg-zinc-800/60 text-zinc-300 hover:border-amber-500/60 hover:text-amber-300"
      }`}
      aria-label="Copiar al portapapeles"
    >
      {copied ? "✓ Copiado" : label}
    </button>
  );
}

export function CodeBlock({ code, lang }: { code: string; lang?: string }) {
  return (
    <div className="group relative overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
      <div className="flex items-center justify-between border-b border-zinc-800/80 bg-zinc-900/60 px-3 py-1.5">
        <span className="text-[11px] uppercase tracking-wider text-zinc-500">{lang ?? "terminal"}</span>
        <CopyButton text={code} />
      </div>
      <pre className="overflow-x-auto p-3.5 text-[13px] leading-relaxed text-emerald-300">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function PromptCard({ title, prompt, note }: { title: string; prompt: string; note?: string }) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-colors hover:border-zinc-700">
      <div className="mb-2 flex items-start justify-between gap-3">
        <h4 className="font-semibold text-zinc-100">{title}</h4>
        <CopyButton text={prompt} />
      </div>
      <p className="flex-1 whitespace-pre-wrap rounded-lg bg-zinc-950/70 p-3 text-[13.5px] leading-relaxed text-zinc-300 ring-1 ring-zinc-800/60">
        “{prompt}”
      </p>
      {note && <p className="mt-2.5 text-xs leading-relaxed text-amber-300/80">💡 {note}</p>}
    </div>
  );
}

export function Accordion({ items }: { items: { q: string; a: ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-zinc-800 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/40">
      {items.map((item, i) => (
        <div key={i}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-zinc-800/40"
          >
            <span className="font-medium text-zinc-100">{item.q}</span>
            <span
              className={`text-amber-400 transition-transform duration-200 ${open === i ? "rotate-45" : ""}`}
            >
              ＋
            </span>
          </button>
          <div
            className={`grid transition-all duration-300 ${
              open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="px-5 pb-5 text-[14.5px] leading-relaxed text-zinc-400">{item.a}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Section({
  id,
  kicker,
  title,
  intro,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-14 first:pt-8">
      <p className="mb-1.5 text-sm font-semibold uppercase tracking-widest text-amber-400/90">{kicker}</p>
      <h2 className="mb-4 text-2xl font-bold text-zinc-50 sm:text-3xl">{title}</h2>
      {intro && <div className="mb-8 max-w-3xl text-[15.5px] leading-relaxed text-zinc-400">{intro}</div>}
      {children}
    </section>
  );
}

export function Pill({ children, active, onClick }: { children: ReactNode; active?: boolean; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all ${
        active
          ? "border-amber-500/70 bg-amber-500/15 text-amber-300 shadow-[0_0_18px_-6px_rgba(245,158,11,0.5)]"
          : "border-zinc-700 bg-zinc-900/60 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200"
      }`}
    >
      {children}
    </button>
  );
}
