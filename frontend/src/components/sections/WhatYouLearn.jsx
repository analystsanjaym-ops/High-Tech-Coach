import {
  Activity,
  MonitorPlay,
  Brain,
  ClipboardList,
  Target,
  Cpu,
} from "lucide-react";
import { LEARNINGS } from "@/lib/content";

const ICONS = { Activity, MonitorPlay, Brain, ClipboardList, Target, Cpu };

export default function WhatYouLearn() {
  return (
    <section
      data-testid="learn-section"
      className="relative py-24 sm:py-32 bg-[#0B132B] border-t border-white/5"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FFC107]">
              What you’ll learn
            </p>
            <h2 className="font-heading mt-4 text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white leading-[1.05]">
              Six skills modern coaches can’t ignore.
            </h2>
            <p className="mt-5 text-base text-slate-300 leading-relaxed">
              Every lesson connects theory to the practice ground — so by Day 5,
              you’ll be coaching with structure, evidence and confidence.
            </p>
          </div>

          <ul
            data-testid="learn-list"
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {LEARNINGS.map((l, i) => {
              const Icon = ICONS[l.icon];
              return (
                <li
                  key={l.title}
                  data-testid={`learn-item-${i}`}
                  className="coach-card flex items-center gap-4 border border-white/10 bg-[#131E3A]/50 px-5 py-5"
                >
                  <div className="grid place-items-center h-11 w-11 border border-[#FFC107]/40 text-[#FFC107] shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-base font-semibold text-white">
                    {l.title}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
