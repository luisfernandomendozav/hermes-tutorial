"use client";

import { useEffect, useRef, useState } from "react";
import { chatDemos } from "@/data/manual";
import { usePersona } from "./PersonaContext";

export function ChatDemo() {
  const { personaId, persona } = usePersona();
  const demo = chatDemos[personaId];
  const [visible, setVisible] = useState(1);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Al cambiar de perfil, reinicia la conversación
  useEffect(() => {
    setVisible(1);
    setTyping(false);
  }, [personaId]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [visible, typing]);

  const done = visible >= demo.messages.length;

  const next = () => {
    if (done || typing) return;
    const upcoming = demo.messages[visible];
    if (upcoming.role === "hermes") {
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        setVisible((v) => v + 1);
      }, 900);
    } else {
      setVisible((v) => v + 1);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl">
      <div className="flex items-center gap-3 border-b border-zinc-800 bg-zinc-900/80 px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-red-500/70" />
          <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
          <span className="h-3 w-3 rounded-full bg-green-500/70" />
        </div>
        <div className="flex items-center gap-2 text-sm text-zinc-300">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-600 text-xs font-bold text-zinc-950">
            H
          </span>
          <div>
            <span className="font-semibold text-zinc-100">Hermes</span>
            <span className="ml-2 text-xs text-emerald-400">● en línea</span>
          </div>
        </div>
        <span className="ml-auto hidden text-xs text-zinc-500 sm:block">
          {persona.emoji} {demo.title}
        </span>
      </div>

      <div ref={scrollRef} className="h-[420px] space-y-4 overflow-y-auto p-4 sm:p-5">
        {demo.messages.slice(0, visible).map((m, i) => (
          <div key={`${personaId}-${i}`} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[13.5px] leading-relaxed shadow-md sm:max-w-[75%] ${
                m.role === "user"
                  ? "rounded-br-sm bg-amber-600/90 text-zinc-950"
                  : "rounded-bl-sm border border-zinc-800 bg-zinc-900 text-zinc-200"
              }`}
              style={{ animation: "chatIn 0.3s ease-out" }}
            >
              {m.text}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start">
            <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-zinc-800 bg-zinc-900 px-4 py-3">
              <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-500 [animation-delay:0ms]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-500 [animation-delay:150ms]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-500 [animation-delay:300ms]" />
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3 border-t border-zinc-800 bg-zinc-900/60 px-4 py-3">
        {done ? (
          <>
            <p className="text-sm text-zinc-400">Fin de la demo — cambia de perfil arriba para ver otra conversación.</p>
            <button
              onClick={() => setVisible(1)}
              className="ml-auto rounded-lg border border-zinc-700 px-3 py-1.5 text-sm text-zinc-300 transition-colors hover:border-amber-500/60 hover:text-amber-300"
            >
              ↺ Repetir
            </button>
          </>
        ) : (
          <button
            onClick={next}
            disabled={typing}
            className="mx-auto rounded-lg bg-amber-500 px-5 py-2 text-sm font-semibold text-zinc-950 shadow-[0_0_24px_-6px_rgba(245,158,11,0.7)] transition-all hover:bg-amber-400 disabled:opacity-50"
          >
            {typing ? "Hermes está escribiendo…" : "Ver siguiente mensaje →"}
          </button>
        )}
      </div>
    </div>
  );
}
