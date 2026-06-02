import { BadgeCheck, Award, Users, Globe } from "lucide-react";

const COACH_IMG =
  "https://images.pexels.com/photos/7207363/pexels-photo-7207363.jpeg";

export default function AboutCoach() {
  return (
    <section
      data-testid="coach-section"
      className="relative py-24 sm:py-32 bg-[#0B132B] border-t border-white/5"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Photo frame */}
          <div className="lg:col-span-5">
            <div
              data-testid="coach-photo-frame"
              className="relative border border-[#FFC107]/50 p-3 bg-[#131E3A]/60"
            >
              <img
                src={COACH_IMG}
                alt="Cricket coach portrait"
                className="w-full h-[460px] object-cover"
                loading="lazy"
              />
              <div className="absolute -bottom-4 -right-4 bg-[#FFC107] text-[#0B132B] px-4 py-2 font-heading text-sm font-bold tracking-wider uppercase">
                Level 3 Coach
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FFC107]">
              About your coach
            </p>
            <h2 className="font-heading mt-4 text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white leading-[1.05]">
              A Level 3 Cricket Coach & Coach Educator from India.
            </h2>
            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed">
              With years of experience training aspiring cricketers and mentoring
              other coaches, your instructor brings together biomechanics,
              modern video analysis, and sports psychology into a structured
              path anyone can follow.
            </p>

            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              This 5-day WhatsApp class is designed to give you exactly what was
              missing in your own coaching education — clarity, science, and
              modern practice.
            </p>

            {/* Credentials chips */}
            <ul className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: BadgeCheck, label: "Level 3 Certified Cricket Coach" },
                { icon: Award, label: "Recognised Coach Educator" },
                { icon: Users, label: "Mentored 1,000+ aspiring coaches" },
                { icon: Globe, label: "Modern, tech-enabled methodology" },
              ].map((c, i) => (
                <li
                  key={c.label}
                  data-testid={`coach-credential-${i}`}
                  className="flex items-center gap-3 border border-white/10 bg-[#131E3A]/50 px-4 py-3"
                >
                  <c.icon className="h-5 w-5 text-[#FFC107] shrink-0" />
                  <span className="text-sm font-semibold text-white">
                    {c.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
