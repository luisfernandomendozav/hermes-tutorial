"use client";

import { useState } from "react";
import { featureGroups } from "@/data/manual";
import { Pill } from "./ui";

export function FeatureGrid() {
  const [group, setGroup] = useState(0);
  const [openCard, setOpenCard] = useState<number | null>(null);
  const current = featureGroups[group];

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-2">
        {featureGroups.map((g, i) => (
          <Pill
            key={g.group}
            active={group === i}
            onClick={() => {
              setGroup(i);
              setOpenCard(null);
            }}
          >
            {g.group}
          </Pill>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {current.features.map((f, i) => {
          const open = openCard === i;
          return (
            <button
              key={f.title}
              onClick={() => setOpenCard(open ? null : i)}
              className={`rounded-xl border p-5 text-left transition-all ${
                open
                  ? "border-amber-500/50 bg-zinc-900/80 shadow-[0_0_28px_-10px_rgba(245,158,11,0.4)]"
                  : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-600"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{f.icon}</span>
                  <h4 className="font-semibold text-zinc-100">{f.title}</h4>
                </div>
                <span className={`text-amber-400 transition-transform duration-200 ${open ? "rotate-45" : ""}`}>＋</span>
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">{f.summary}</p>
              <div
                className={`grid transition-all duration-300 ${open ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="overflow-hidden">
                  <p className="border-t border-zinc-800 pt-3 text-[13.5px] leading-relaxed text-zinc-300">{f.detail}</p>
                  {f.example && (
                    <p className="mt-3 rounded-lg bg-zinc-950/80 p-3 text-[13px] italic leading-relaxed text-amber-200/90 ring-1 ring-amber-500/20">
                      {f.example}
                    </p>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
