"use client";

import { useEffect, useState } from "react";
import { cronExamples, faqs, officialLinks, platforms } from "@/data/manual";
import { PersonaProvider, PersonaSwitcher, usePersona } from "./PersonaContext";
import { Accordion, CodeBlock, PromptCard, Section } from "./ui";
import { Quickstart } from "./Quickstart";
import { FeatureGrid } from "./FeatureGrid";
import { PromptGallery } from "./PromptGallery";
import { ChatDemo } from "./ChatDemo";
import { CronBuilder } from "./CronBuilder";
import { CommandTable } from "./CommandTable";

const navItems = [
  { id: "que-es", label: "¿Qué es Hermes?" },
  { id: "empezar", label: "Empieza en 10 minutos" },
  { id: "capacidades", label: "Todo lo que puede hacer" },
  { id: "ejemplos", label: "Ejemplos para tu trabajo" },
  { id: "demo", label: "Demo interactiva" },
  { id: "automatizaciones", label: "Automatizaciones" },
  { id: "memoria", label: "Memoria y skills" },
  { id: "mensajeria", label: "Telegram, WhatsApp y más" },
  { id: "integraciones", label: "Integraciones avanzadas" },
  { id: "comandos", label: "Comandos de referencia" },
  { id: "consejos", label: "Consejos de oro" },
  { id: "faq", label: "Preguntas frecuentes" },
];

function Sidebar() {
  const [active, setActive] = useState("que-es");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-24 hidden max-h-[calc(100vh-7rem)] w-60 shrink-0 overflow-y-auto lg:block">
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-600">Contenido</p>
      <ul className="space-y-1 border-l border-zinc-800">
        {navItems.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`-ml-px block border-l-2 py-1.5 pl-4 text-[13.5px] transition-colors ${
                active === item.id
                  ? "border-amber-500 font-medium text-amber-300"
                  : "border-transparent text-zinc-500 hover:border-zinc-600 hover:text-zinc-300"
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function CronExamplesByPersona() {
  const { personaId, persona } = usePersona();
  const examples = cronExamples[personaId];
  return (
    <div>
      <p className="mb-3 text-sm text-zinc-400">
        Automatizaciones favoritas para <strong className="text-zinc-200">{persona.label.toLowerCase()}</strong>{" "}
        (cambia de perfil arriba para ver otras):
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        {examples.map((ex) => (
          <div key={ex.title} className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                ⏰ {ex.schedule}
              </span>
              <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-medium text-sky-300">
                📨 {ex.delivery}
              </span>
            </div>
            <h4 className="mb-2 font-semibold text-zinc-100">{ex.title}</h4>
            <PromptCardLite prompt={ex.prompt} />
          </div>
        ))}
      </div>
    </div>
  );
}

function PromptCardLite({ prompt }: { prompt: string }) {
  return (
    <div className="flex-1">
      <p className="rounded-lg bg-zinc-950/70 p-3 text-[13px] leading-relaxed text-zinc-300 ring-1 ring-zinc-800/60">
        “{prompt}”
      </p>
    </div>
  );
}

function Hero() {
  return (
    <header className="relative overflow-hidden border-b border-zinc-800">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 80% at 70% 10%, rgba(245,158,11,0.14), transparent 60%), radial-gradient(40% 60% at 20% 90%, rgba(249,115,22,0.08), transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm text-amber-300">
          ⚡ Manual en español · No necesitas saber programar
        </p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-zinc-50 sm:text-5xl">
          Hermes: el asistente de IA que{" "}
          <span className="bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">
            trabaja para ti
          </span>
          , no solo conversa
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400">
          Hermes es el agente de inteligencia artificial de código abierto de{" "}
          <a
            href="https://nousresearch.com/"
            target="_blank"
            rel="noreferrer"
            className="text-amber-300 underline decoration-amber-500/40 underline-offset-4 hover:text-amber-200"
          >
            Nous Research
          </a>
          . Investiga en la web, redacta correos, organiza tu agenda, te avisa por Telegram o WhatsApp y aprende cómo
          trabajas — todo con instrucciones en español normal. Esta guía es tu referencia completa: guárdala en
          favoritos.
        </p>
        <div className="mt-8">
          <p className="mb-3 text-sm font-medium text-zinc-300">
            👉 Primero dinos a qué te dedicas — los ejemplos de todo el manual se adaptarán a tu trabajo:
          </p>
          <PersonaSwitcher />
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#empezar"
            className="rounded-xl bg-amber-500 px-6 py-3 font-semibold text-zinc-950 shadow-[0_0_30px_-8px_rgba(245,158,11,0.8)] transition-all hover:bg-amber-400"
          >
            Empezar en 10 minutos →
          </a>
          <a
            href="#demo"
            className="rounded-xl border border-zinc-700 px-6 py-3 font-semibold text-zinc-200 transition-colors hover:border-amber-500/50 hover:text-amber-300"
          >
            Ver una demo primero
          </a>
        </div>
      </div>
    </header>
  );
}

function TopBar() {
  return (
    <div className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-5 py-3">
        <a href="#" className="flex items-center gap-2.5 font-bold text-zinc-100">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-600 text-sm font-black text-zinc-950">
            H
          </span>
          Manual de Hermes
        </a>
        <span className="hidden rounded-full border border-zinc-700 px-2.5 py-0.5 text-[11px] text-zinc-500 sm:block">
          Guía no oficial en español
        </span>
        <div className="ml-auto hidden items-center gap-4 text-sm md:flex">
          <a href="#comandos" className="text-zinc-400 transition-colors hover:text-amber-300">
            Comandos
          </a>
          <a href="#faq" className="text-zinc-400 transition-colors hover:text-amber-300">
            FAQ
          </a>
          <a
            href="https://hermes-agent.nousresearch.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-amber-500/40 px-3 py-1.5 text-amber-300 transition-colors hover:bg-amber-500/10"
          >
            Sitio oficial ↗
          </a>
        </div>
      </div>
    </div>
  );
}

function Body() {
  return (
    <div className="mx-auto flex max-w-7xl gap-10 px-5">
      <Sidebar />
      <main className="min-w-0 flex-1 divide-y divide-zinc-800/60 pb-20">
        {/* ------------------------------------------------ ¿Qué es? */}
        <Section
          id="que-es"
          kicker="Capítulo 1"
          title="¿Qué es Hermes y por qué te va a cambiar la semana?"
          intro={
            <>
              <p className="mb-4">
                Piensa en Hermes como un <strong className="text-zinc-200">asistente personal digital</strong> que vive
                en tu computadora (o en un pequeño servidor) y al que le hablas como le hablarías a un colega: “busca
                esto”, “redáctame aquello”, “recuérdame lo otro”, “todos los lunes mándame tal cosa”.
              </p>
              <p className="mb-4">
                La diferencia con un chat de IA normal es que Hermes <strong className="text-zinc-200">hace</strong>{" "}
                las cosas: navega la web de verdad, lee y crea archivos, manda mensajes, ejecuta tareas programadas
                aunque estés dormida, y <strong className="text-zinc-200">aprende de ti</strong> — cada semana entiende
                mejor tu trabajo, tus clientes y tu estilo. Sus creadores lo describen como “el agente que crece
                contigo”.
              </p>
            </>
          }
        >
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: "🛠️",
                title: "Actúa, no solo opina",
                text: "Más de 60 herramientas: web, archivos, navegador, imágenes, voz. Le pides el resultado, no los pasos.",
              },
              {
                icon: "📱",
                title: "Vive donde tú vives",
                text: "Háblale por Telegram, WhatsApp, Discord, Slack, correo o SMS. Desde el celular, como a un contacto más.",
              },
              {
                icon: "🌱",
                title: "Mejora con el uso",
                text: "Memoria persistente + skills: recuerda tus preferencias y convierte tareas repetitivas en rutinas perfectas.",
              },
            ].map((c) => (
              <div key={c.title} className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">
                <div className="mb-2 text-3xl">{c.icon}</div>
                <h3 className="mb-1.5 font-semibold text-zinc-100">{c.title}</h3>
                <p className="text-[13.5px] leading-relaxed text-zinc-400">{c.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 text-[14.5px] leading-relaxed text-zinc-400">
            <p className="mb-2 font-semibold text-zinc-200">Datos rápidos:</p>
            <ul className="grid gap-1.5 sm:grid-cols-2">
              <li>✔️ Gratuito y de código abierto (pagas solo el modelo de IA que elijas)</li>
              <li>✔️ Funciona en Windows, Mac, Linux e incluso Android</li>
              <li>✔️ Compatible con ~20 plataformas de mensajería</li>
              <li>✔️ Usa el modelo de IA que prefieras, sin ataduras</li>
              <li>✔️ Con catálogo de ~90 skills incluidas y ~60 instalables</li>
              <li>✔️ Tú controlas la seguridad: aprobaciones, accesos y respaldos</li>
            </ul>
          </div>
        </Section>

        {/* ------------------------------------------------ Empezar */}
        <Section
          id="empezar"
          kicker="Capítulo 2"
          title="Empieza en 10 minutos"
          intro={
            <p>
              Marca cada paso conforme lo completes. Si algo se atora, el comando{" "}
              <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-[13px] text-emerald-300">hermes doctor</code>{" "}
              diagnostica el problema, y la sección de{" "}
              <a href="#faq" className="text-amber-300 underline underline-offset-4">
                preguntas frecuentes
              </a>{" "}
              resuelve las dudas típicas.
            </p>
          }
        >
          <Quickstart />
        </Section>

        {/* ------------------------------------------------ Capacidades */}
        <Section
          id="capacidades"
          kicker="Capítulo 3"
          title="Todo lo que puede hacer"
          intro={
            <p>
              Explora por categoría y haz clic en cualquier tarjeta para ver el detalle y un ejemplo real. No necesitas
              memorizar nada: basta con saber que la capacidad existe para poder pedirla con tus palabras.
            </p>
          }
        >
          <FeatureGrid />
        </Section>

        {/* ------------------------------------------------ Ejemplos */}
        <Section
          id="ejemplos"
          kicker="Capítulo 4"
          title="Ejemplos listos para tu trabajo"
          intro={
            <p>
              Esta es la sección para tener a la mano todos los días. Elige tu perfil y obtén plantillas de peticiones
              probadas para las 6 tareas más comunes. Cópialas, cambia los datos y listo.
            </p>
          }
        >
          <PromptGallery />
        </Section>

        {/* ------------------------------------------------ Demo */}
        <Section
          id="demo"
          kicker="Capítulo 5"
          title="Así se siente trabajar con Hermes"
          intro={
            <p>
              Una conversación real y típica, según tu perfil. Ve avanzando mensaje por mensaje — fíjate cómo Hermes no
              solo responde: agenda, recuerda, redacta, investiga y propone el siguiente paso.
            </p>
          }
        >
          <div className="mb-5">
            <PersonaSwitcher compact />
          </div>
          <ChatDemo />
        </Section>

        {/* ------------------------------------------------ Automatizaciones */}
        <Section
          id="automatizaciones"
          kicker="Capítulo 6"
          title="Automatizaciones: que trabaje mientras tú no"
          intro={
            <>
              <p className="mb-4">
                La joya de la corona. Las <strong className="text-zinc-200">tareas programadas (cron)</strong> hacen
                que Hermes ejecute trabajos por sí solo — cada mañana, cada hora, cada lunes — y te mande el resultado
                por Telegram, WhatsApp o donde elijas. Se crean con lenguaje natural: literalmente le dices “todos los
                días a las 8…” y él se encarga.
              </p>
              <p>
                Consejo de experto: para monitoreos, pídele que{" "}
                <em>“solo me avises si hay algo nuevo”</em> — Hermes puede quedarse callado cuando no hay novedades
                (internamente usa la etiqueta <code className="rounded bg-zinc-800 px-1 text-[13px]">[SILENT]</code>),
                y así no te llena de mensajes ni gastas de más.
              </p>
            </>
          }
        >
          <div className="mb-5">
            <PersonaSwitcher compact />
          </div>
          <div className="mb-8">
            <CronExamplesByPersona />
          </div>
          <CronBuilder />
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">
              <h4 className="mb-2 font-semibold text-zinc-100">📬 ¿A dónde llegan los resultados?</h4>
              <p className="text-[13.5px] leading-relaxed text-zinc-400">
                Al chat donde creaste la tarea, a un canal específico (
                <code className="text-zinc-300">deliver=&quot;telegram&quot;</code>,{" "}
                <code className="text-zinc-300">&quot;discord:#equipo&quot;</code>), a varios a la vez, o a un archivo
                local. En Telegram, usa <code className="text-emerald-300">/sethome</code> en el chat donde quieras
                recibir todo.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">
              <h4 className="mb-2 font-semibold text-zinc-100">🔗 Encadena tareas</h4>
              <p className="text-[13.5px] leading-relaxed text-zinc-400">
                Una tarea puede usar el resultado de otra: “a las 7 recopila las noticias del sector” → “a las 7:30
                filtra las 5 más importantes y mándamelas”. Se crean pipelines completos sin escribir código.
              </p>
            </div>
          </div>
        </Section>

        {/* ------------------------------------------------ Memoria y skills */}
        <Section
          id="memoria"
          kicker="Capítulo 7"
          title="Memoria y skills: el asistente que crece contigo"
          intro={
            <p>
              Esto es lo que distingue a Hermes de cualquier chat de IA: tiene un{" "}
              <strong className="text-zinc-200">ciclo de aprendizaje integrado</strong>. Guarda hechos sobre ti y tu
              trabajo (memoria), convierte procedimientos en recetas reutilizables (skills) y puede buscar en todas sus
              conversaciones pasadas contigo.
            </p>
          }
        >
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
              <h3 className="mb-3 text-lg font-bold text-zinc-100">🧠 Memoria</h3>
              <ul className="space-y-3 text-[14px] leading-relaxed text-zinc-400">
                <li>
                  <strong className="text-zinc-200">USER.md — tu perfil.</strong> Quién eres, cómo te gusta que te
                  responda, tus preferencias. Se carga al inicio de cada sesión.
                </li>
                <li>
                  <strong className="text-zinc-200">MEMORY.md — sus notas.</strong> Hechos de tu trabajo, convenciones
                  y lecciones aprendidas (“las fichas siempre en 3 versiones”, “el director no agenda nada antes de las
                  10”).
                </li>
                <li>
                  <strong className="text-zinc-200">Aprende solo, pero tú mandas.</strong> Guarda cosas cuando detecta
                  preferencias o cuando le dices “recuerda esto”. Puedes exigir aprobación previa y revisar todo con{" "}
                  <code className="text-emerald-300">/memory pending</code>.
                </li>
                <li>
                  <strong className="text-zinc-200">Busca en el pasado.</strong> “¿Qué acordamos con ese cliente en
                  junio?” — encuentra conversaciones de semanas atrás.
                </li>
              </ul>
              <div className="mt-4">
                <CodeBlock
                  lang="díselo así"
                  code={'"Recuerda para la próxima: los reportes al director\nsiempre en máximo una página y con viñetas."'}
                />
              </div>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
              <h3 className="mb-3 text-lg font-bold text-zinc-100">🎓 Skills</h3>
              <ul className="space-y-3 text-[14px] leading-relaxed text-zinc-400">
                <li>
                  <strong className="text-zinc-200">Recetas de procedimientos.</strong> Documentos que Hermes consulta
                  cuando los necesita: cómo armas un itinerario, tu formato de minutas, tu proceso de cotización.
                </li>
                <li>
                  <strong className="text-zinc-200">Se crean solas o a pedido.</strong> Tras una tarea compleja, Hermes
                  propone guardarla como skill. O dile: “guarda lo que acabas de hacer como skill”.
                </li>
                <li>
                  <strong className="text-zinc-200">Catálogos instalables.</strong> ~90 incluidas y ~60 más con{" "}
                  <code className="text-emerald-300">/skills browse</code>: búsqueda, GitHub, herramientas de oficina y
                  más. Todas pasan escaneo de seguridad.
                </li>
                <li>
                  <strong className="text-zinc-200">Enséñale con /learn.</strong> Dale un documento o descríbele un
                  procedimiento y lo convierte en skill con el formato correcto.
                </li>
              </ul>
              <div className="mt-4">
                <CodeBlock
                  lang="díselo así"
                  code={'"Guarda como skill este proceso: cada propiedad nueva\nse publica con ficha, 5 fotos y precio por m² comparado."'}
                />
              </div>
            </div>
          </div>
          <p className="mt-5 rounded-xl border border-amber-500/25 bg-amber-500/5 p-4 text-[14px] leading-relaxed text-amber-100/80">
            📌 Regla fácil de recordar: <strong>la memoria guarda hechos</strong> (“el cliente prefiere las mañanas”),{" "}
            <strong>las skills guardan procedimientos</strong> (“así se arma el reporte semanal”). Juntas hacen que el
            Hermes del mes 3 sea muchísimo más útil que el del día 1.
          </p>
        </Section>

        {/* ------------------------------------------------ Mensajería */}
        <Section
          id="mensajeria"
          kicker="Capítulo 8"
          title="Háblale por Telegram, WhatsApp y donde ya trabajas"
          intro={
            <p>
              Hermes tiene un <strong className="text-zinc-200">gateway de mensajería</strong>: un puente que lo conecta
              a unas 20 plataformas a la vez. Instalado una vez, le hablas desde el celular como a cualquier contacto —
              con notas de voz incluidas (las transcribe solo).
            </p>
          }
        >
          <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {platforms.map((p) => (
              <div key={p.name} className="flex items-start gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
                <span className="text-2xl">{p.icon}</span>
                <div>
                  <h4 className="font-semibold text-zinc-100">{p.name}</h4>
                  <p className="text-[13px] leading-relaxed text-zinc-400">{p.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
            <h3 className="mb-4 text-lg font-bold text-zinc-100">✈️ Tutorial: conecta Telegram en 5 pasos</h3>
            <ol className="space-y-4 text-[14px] leading-relaxed text-zinc-400">
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-xs font-bold text-amber-300">1</span>
                <span>
                  En Telegram, escríbele a <strong className="text-zinc-200">@BotFather</strong> y mándale{" "}
                  <code className="text-emerald-300">/newbot</code>. Elige un nombre y un usuario (debe terminar en{" "}
                  <em>bot</em>). Te dará un <strong className="text-zinc-200">token</strong> — guárdalo.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-xs font-bold text-amber-300">2</span>
                <span>
                  Escríbele a <strong className="text-zinc-200">@userinfobot</strong> para conocer tu{" "}
                  <strong className="text-zinc-200">ID numérico</strong> de usuario.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-xs font-bold text-amber-300">3</span>
                <span className="w-full">
                  En tu computadora corre el asistente y elige Telegram; te pedirá el token y tu ID:
                  <span className="mt-2 block">
                    <CodeBlock code="hermes gateway setup" />
                  </span>
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-xs font-bold text-amber-300">4</span>
                <span className="w-full">
                  Enciende el puente (déjalo corriendo; muchos lo dejan en un servidor 24/7):
                  <span className="mt-2 block">
                    <CodeBlock code="hermes gateway" />
                  </span>
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-xs font-bold text-amber-300">5</span>
                <span>
                  Abre el chat con tu bot y salúdalo 👋. Usa <code className="text-emerald-300">/sethome</code> para que
                  ahí lleguen los resultados de tus automatizaciones. Solo los usuarios que autorizaste pueden hablarle.
                </span>
              </li>
            </ol>
          </div>
        </Section>

        {/* ------------------------------------------------ Integraciones */}
        <Section
          id="integraciones"
          kicker="Capítulo 9"
          title="Integraciones avanzadas (para cuando quieras más)"
          intro={
            <p>
              No las necesitas el primer día, pero conviene saber que existen. Cuando tu uso crezca — o cuando tengas a
              alguien técnico cerca — estas puertas están abiertas.
            </p>
          }
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: "🔌",
                title: "MCP: conéctalo a casi cualquier servicio",
                text: "El Model Context Protocol es un estándar para darle herramientas nuevas a Hermes: calendarios, CRMs, bases de datos, hojas de cálculo. Si un servicio tiene servidor MCP, Hermes puede usarlo. Se configura una vez y las herramientas aparecen en la conversación.",
              },
              {
                icon: "🤖",
                title: "Cualquier modelo de IA, sin ataduras",
                text: "Nous Portal (lo más fácil), OpenRouter, OpenAI, Anthropic o tu propio servidor local. Cambias con /model en cualquier momento. Incluye rutas de respaldo: si un proveedor falla, salta automáticamente al siguiente.",
              },
              {
                icon: "🧩",
                title: "Plugins y hooks",
                text: "Extensiones que agregan herramientas o reaccionan a eventos (registrar actividad, mandar alertas) sin tocar el código de Hermes. Hay plugins incluidos que se activan solos.",
              },
              {
                icon: "🖥️",
                title: "API compatible con OpenAI",
                text: "Hermes puede exponerse como una API estándar, para conectarle cualquier aplicación o interfaz de chat que ya conozcas.",
              },
              {
                icon: "🧠",
                title: "Memoria externa profesional",
                text: "Además de su memoria propia, se conecta a proveedores especializados (Honcho, Mem0 y otros) para una memoria más profunda y con razonamiento.",
              },
              {
                icon: "👨‍💻",
                title: "Para los técnicos del equipo",
                text: "Se integra a editores (VS Code, Zed, JetBrains vía ACP), se usa como librería de Python, corre en Docker y tiene arquitectura documentada para contribuir. El código es abierto: github.com/NousResearch/hermes-agent.",
              },
            ].map((c) => (
              <div key={c.title} className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">
                <h4 className="mb-1.5 font-semibold text-zinc-100">
                  <span className="mr-2">{c.icon}</span>
                  {c.title}
                </h4>
                <p className="text-[13.5px] leading-relaxed text-zinc-400">{c.text}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ------------------------------------------------ Comandos */}
        <Section
          id="comandos"
          kicker="Capítulo 10"
          title="Comandos de referencia"
          intro={
            <p>
              Los comandos son atajos, no requisitos: casi todo se puede pedir con palabras. Pero cuando quieras ir
              directo al grano, aquí está la chuleta. Busca por lo que quieres hacer.
            </p>
          }
        >
          <CommandTable />
        </Section>

        {/* ------------------------------------------------ Consejos */}
        <Section
          id="consejos"
          kicker="Capítulo 11"
          title="Consejos de oro (aprendidos a la mala por otros)"
        >
          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                icon: "🎯",
                title: "Sé específica, no educada de más",
                text: "“Redacta un correo” da resultados mediocres. “Redacta un correo formal de máximo 6 líneas rechazando la reunión del jueves y proponiendo el martes a las 10” da resultados perfectos. Contexto, datos y tono: esa es la fórmula.",
              },
              {
                icon: "📝",
                title: "Preséntate el primer día",
                text: "Dedica 5 minutos a contarle quién eres, a qué te dedicas, cómo te gusta que te responda. Se guarda en su memoria y todo lo demás mejora desde entonces.",
              },
              {
                icon: "🔁",
                title: "Convierte lo repetitivo en skill",
                text: "La tercera vez que le pidas lo mismo, dile “guarda esto como skill”. La cuarta vez saldrá perfecto a la primera.",
              },
              {
                icon: "💰",
                title: "Cuida los costos sin sufrir",
                text: "Usa /compress en conversaciones largas, /usage para ver el consumo, y evita cambiar de modelo a cada rato (rompe el caché y encarece). Las automatizaciones silenciosas ([SILENT]) evitan gasto innecesario.",
              },
              {
                icon: "🔒",
                title: "Seguridad básica no negociable",
                text: "Nunca abras tu bot a “todos los usuarios”. Autoriza IDs específicos. Revisa antes de aprobar acciones marcadas como peligrosas. Para trabajos delicados con archivos, recuerda que /undo existe.",
              },
              {
                icon: "🧾",
                title: "Verifica lo crítico",
                text: "Montos, fechas, cláusulas legales y todo lo que se firme: revísalo tú. Hermes es un borrador brillante y un investigador incansable, pero la responsabilidad final es tuya — igual que con cualquier asistente.",
              },
              {
                icon: "📱",
                title: "El combo ganador: servidor + Telegram",
                text: "Un servidor pequeño (~$5 USD/mes) corriendo Hermes 24/7 + el bot de Telegram en tu celular = un asistente que nunca duerme y te acompaña a todos lados.",
              },
              {
                icon: "🗣️",
                title: "Usa notas de voz",
                text: "Saliendo de una reunión o manejando (¡de copiloto!), mándale un audio con todo lo que traes en la cabeza. Lo transcribe, lo organiza y te lo devuelve como lista de pendientes.",
              },
            ].map((c) => (
              <div key={c.title} className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">
                <h4 className="mb-1.5 font-semibold text-zinc-100">
                  <span className="mr-2">{c.icon}</span>
                  {c.title}
                </h4>
                <p className="text-[13.5px] leading-relaxed text-zinc-400">{c.text}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ------------------------------------------------ FAQ */}
        <Section id="faq" kicker="Capítulo 12" title="Preguntas frecuentes">
          <Accordion items={faqs.map((f) => ({ q: f.q, a: f.a }))} />
        </Section>
      </main>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-5 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-md">
            <p className="mb-2 flex items-center gap-2 font-bold text-zinc-100">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-600 text-xs font-black text-zinc-950">
                H
              </span>
              Manual de Hermes en español
            </p>
            <p className="text-sm leading-relaxed text-zinc-500">
              Guía no oficial, hecha para asistentes, freelancers, agentes inmobiliarios y managers que quieren un
              asistente de IA de verdad. Hermes Agent es un proyecto de código abierto de Nous Research.
            </p>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-zinc-600">Recursos oficiales</p>
            <ul className="space-y-1.5 text-sm">
              {officialLinks.map((l) => (
                <li key={l.url}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-zinc-400 transition-colors hover:text-amber-300"
                  >
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-8 text-xs text-zinc-600">
          Los ejemplos (nombres, precios, artistas) son ficticios e ilustrativos. Verifica siempre la documentación
          oficial: las funciones evolucionan rápido.
        </p>
      </div>
    </footer>
  );
}

export function Manual() {
  return (
    <PersonaProvider>
      <TopBar />
      <Hero />
      <Body />
      <Footer />
    </PersonaProvider>
  );
}
