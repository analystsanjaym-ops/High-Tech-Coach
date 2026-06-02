import { GraduationCap, Trophy, Building2, Users } from "lucide-react";
import { AUDIENCE } from "@/lib/content";

const ICONS = { GraduationCap, Trophy, Building2, Users };

export default function WhoItsFor({ onRegister }) {
  return (
    <section
      data-testid="audience-section"
      className="relative py-24 sm:py-32 bg-[#0B132B] border-t border-white/5"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FFC107]">
            Who it’s for
          </p>
          <h2 className="font-heading mt-4 text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white leading-[1.05]">
            Built for serious cricket minds.
          </h2>
          <p className="mt-5 text-base text-slate-300 leading-relaxed">
            Whether you’re starting out or scaling your academy, this 5-day
            class will sharpen your modern coaching toolkit.
          </p>
        </div>

        {/* Bento grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-8 lg:grid-cols-12 gap-5">
          {AUDIENCE.map((a, i) => {
            const Icon = ICONS[a.icon];
            // Vary spans for a bento look
            const span =
              i === 0
                ? "md:col-span-5 lg:col-span-7"
                : i === 1
                ? "md:col-span-3 lg:col-span-5"
                : i === 2
                ? "md:col-span-3 lg:col-span-5"
                : "md:col-span-5 lg:col-span-7";
            return (
              <article
                key={a.title}
                data-testid={`audience-card-${i}`}
                className={`${span} coach-card border border-white/10 bg-[#131E3A]/50 p-7 sm:p-9 flex flex-col justify-between min-h-[200px]`}
              >
                <div className="flex items-center gap-4">
                  <div className="grid place-items-center h-12 w-12 border border-[#FFC107]/40 text-[#FFC107]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
                    {a.title}
                  </h3>
                </div>
                <p className="mt-6 text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
                  {a.desc}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <button
            data-testid="audience-register-button"
            onClick={onRegister}
            className="rounded-none h-12 px-7 bg-[#FFC107] text-[#0B132B] hover:bg-[#E0A800] font-bold tracking-wide text-sm uppercase transition-transform hover:scale-[1.02]"
          >
            Reserve My Free Seat →
          </button>
          <span className="text-sm text-slate-400">
            Open to all skill levels. 100% free.
          </span>
        </div>
      </div>
    </section>
  );
}
