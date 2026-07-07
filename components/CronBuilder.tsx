"use client";

import { useState } from "react";
import { usePersona } from "./PersonaContext";
import { CopyButton } from "./ui";

const frequencies = [
  { label: "Todos los días a las 8:00", phrase: "todos los días a las 8 de la mañana" },
  { label: "Lunes a viernes a las 9:00", phrase: "de lunes a viernes a las 9 de la mañana" },
  { label: "Cada 4 horas", phrase: "cada 4 horas" },
  { label: "Cada lunes a las 9:00", phrase: "cada lunes a las 9 de la mañana" },
  { label: "Cada viernes a las 18:00", phrase: "cada viernes a las 6 de la tarde" },
  { label: "El día 1 de cada mes", phrase: "el día primero de cada mes a las 9" },
];

const channels = ["Telegram", "WhatsApp", "Discord", "Slack", "este mismo chat"];

const taskTemplates: Record<string, string[]> = {
  secretaria: [
    "revisa la agenda del día y mándame el resumen con los compromisos y pendientes",
    "revisa si hay correos sin responder marcados como importantes y lístamelos",
    "recuérdame los cumpleaños y aniversarios de clientes de esta semana",
  ],
  bienesraices: [
    "revisa los portales inmobiliarios y avísame si hay propiedades nuevas en mis zonas de interés",
    "dime a qué prospectos les toca seguimiento hoy, con un borrador de mensaje para cada uno",
    "prepárame un mini reporte de precios del mercado en mis colonias para compartir con clientes",
  ],
  artistas: [
    "busca menciones del artista en noticias y redes, y resúmeme lo relevante",
    "revisa el calendario de la gira y avísame de todo lo que vence en las próximas 48 horas",
    "revisa la venta de boletos de las próximas fechas y compárala con la semana anterior",
  ],
  freelancer: [
    "revisa las plataformas freelance y mándame proyectos nuevos que encajen con mi perfil",
    "revisa mis facturas pendientes de cobro y redáctame los recordatorios para cada cliente",
    "hazme el cierre de la semana: entregas, pendientes, facturación y lo que viene",
  ],
};

export function CronBuilder() {
  const { personaId } = usePersona();
  const templates = taskTemplates[personaId];
  const [freq, setFreq] = useState(0);
  const [channel, setChannel] = useState(0);
  const [taskIdx, setTaskIdx] = useState(0);
  const [customTask, setCustomTask] = useState("");

  const task = customTask.trim() || templates[Math.min(taskIdx, templates.length - 1)];
  const phrase = `Hermes, ${frequencies[freq].phrase} ${task}. Mándame el resultado por ${channels[channel]}.`;

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 sm:p-6">
      <h3 className="mb-1 text-lg font-bold text-zinc-100">🛠️ Arma tu propia automatización</h3>
      <p className="mb-5 text-sm text-zinc-400">
        Elige las piezas y te generamos la frase exacta para decírsela a Hermes. Así de fácil es programarlo: con
        palabras, no con código.
      </p>

      <div className="grid gap-5 md:grid-cols-3">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">1 · ¿Qué debe hacer?</p>
          <div className="space-y-2">
            {templates.map((t, i) => (
              <button
                key={i}
                onClick={() => {
                  setTaskIdx(i);
                  setCustomTask("");
                }}
                className={`w-full rounded-lg border px-3 py-2 text-left text-[13px] leading-snug transition-all ${
                  !customTask && taskIdx === i
                    ? "border-amber-500/70 bg-amber-500/10 text-amber-200"
                    : "border-zinc-700/70 bg-zinc-900 text-zinc-400 hover:border-zinc-500"
                }`}
              >
                {t}
              </button>
            ))}
            <input
              value={customTask}
              onChange={(e) => setCustomTask(e.target.value)}
              placeholder="…o escribe tu propia tarea"
              className="w-full rounded-lg border border-zinc-700/70 bg-zinc-950 px-3 py-2 text-[13px] text-zinc-200 placeholder-zinc-600 outline-none transition-colors focus:border-amber-500/60"
            />
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">2 · ¿Cada cuándo?</p>
          <div className="space-y-2">
            {frequencies.map((f, i) => (
              <button
                key={i}
                onClick={() => setFreq(i)}
                className={`w-full rounded-lg border px-3 py-2 text-left text-[13px] transition-all ${
                  freq === i
                    ? "border-amber-500/70 bg-amber-500/10 text-amber-200"
                    : "border-zinc-700/70 bg-zinc-900 text-zinc-400 hover:border-zinc-500"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">3 · ¿Dónde lo recibes?</p>
          <div className="space-y-2">
            {channels.map((c, i) => (
              <button
                key={c}
                onClick={() => setChannel(i)}
                className={`w-full rounded-lg border px-3 py-2 text-left text-[13px] transition-all ${
                  channel === i
                    ? "border-amber-500/70 bg-amber-500/10 text-amber-200"
                    : "border-zinc-700/70 bg-zinc-900 text-zinc-400 hover:border-zinc-500"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 to-transparent p-4">
        <div className="mb-2 flex items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">Tu frase lista para copiar</p>
          <CopyButton text={phrase} />
        </div>
        <p className="text-[14.5px] leading-relaxed text-zinc-100">“{phrase}”</p>
        <p className="mt-3 text-xs leading-relaxed text-zinc-500">
          Pégasela a Hermes tal cual, en la terminal o por Telegram. Él creará la tarea programada internamente (usa su
          herramienta <code className="text-zinc-400">cronjob</code>). Puedes verla después con{" "}
          <code className="text-zinc-400">hermes cron list</code> y pausarla o borrarla cuando quieras.
        </p>
      </div>
    </div>
  );
}
