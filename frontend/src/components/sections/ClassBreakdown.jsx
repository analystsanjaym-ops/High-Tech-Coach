import {
  Compass,
  Activity,
  Video,
  Brain,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";
import { FIVE_DAYS } from "@/lib/content";

const ICONS = { Compass, Activity, Video, Brain, TrendingUp };

const CURRICULUM_IMG =
  "https://images.pexels.com/photos/37043030/pexels-photo-37043030.jpeg";

export default function ClassBreakdown() {
  return (
    <section
      id="curriculum"
      data-testid="curriculum-section"
      className="relative py-24 sm:py-32 bg-[#0B132B]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Header / textural image */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 fade-up">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FFC107]">
              The 5-Day Plan
            </p>
            <h2 className="font-heading mt-4 text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white leading-[1.05]">
              A complete coaching framework — one day at a time.
            </h2>
            <p className="mt-5 text-base text-slate-300 leading-relaxed">
              Bite-sized lessons delivered directly to your WhatsApp. Short
              enough to finish in a tea break, deep enough to change how you
              coach forever.
            </p>

            <div className="mt-8 border border-white/10 overflow-hidden">
              <img
                src={CURRICULUM_IMG}
                alt="Red cricket ball on pitch"
                className="w-full h-56 object-cover grayscale-[20%]"
                loading="lazy"
              />
            </div>
          </div>

          {/* Timeline */}
          <ol
            data-testid="curriculum-timeline"
            className="lg:col-span-8 relative pl-6 sm:pl-10 border-l-2 border-[#FFC107]/25 space-y-10"
          >
            {FIVE_DAYS.map((d, i) => {
              const Icon = ICONS[d.icon] || CheckCircle2;
              return (
                <li
                  key={d.day}
                  data-testid={`curriculum-day-${i + 1}`}
                  className={`relative fade-up delay-${(i + 1) * 100}`}
                >
                  {/* Node */}
                  <span className="absolute -left-[34px] sm:-left-[50px] top-1 h-5 w-5 grid place-items-center bg-[#0B132B] border-2 border-[#FFC107]">
                    <span className="h-1.5 w-1.5 bg-[#FFC107]" />
                  </span>

                  <div className="coach-card border border-white/10 bg-[#131E3A]/60 p-6 sm:p-7">
                    <div className="flex items-start gap-5">
                      <div className="hidden sm:grid place-items-center h-12 w-12 border border-[#FFC107]/40 text-[#FFC107] shrink-0">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#FFC107]">
                            {d.day}
                          </span>
                          <span className="h-px flex-1 bg-white/10" />
                        </div>
                        <h3 className="font-heading mt-2 text-xl sm:text-2xl font-bold text-white">
                          {d.title}
                        </h3>
                        <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                          {d.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
