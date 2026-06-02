import {
  BadgeCheck,
  Award,
  Trophy,
  Brain,
  Activity,
  Sparkles,
} from "lucide-react";

const COACH_IMG =
  "https://customer-assets.emergentagent.com/job_coach-training-5day/artifacts/era2a1x4_Profile_Cricket.png";

const CREDENTIALS = [
  { icon: BadgeCheck, label: "BCCI Certified Level 3 Coach" },
  { icon: Award, label: "Coach Educator, BCCI Centre of Excellence" },
  { icon: Trophy, label: "Former Tamil Nadu First-Class Cricketer · 8 seasons" },
  { icon: Sparkles, label: "5 years with Tamil Nadu Men's Senior Team" },
  { icon: Brain, label: "Certified in NLP & Sports Psychology" },
  { icon: Activity, label: "Certified in Biomechanics" },
];

const EXPERTISE = [
  "Biomechanics",
  "Video Analysis",
  "Sports Psychology",
  "Performance Enhancement",
  "Coaching Methodology",
  "Planning & Periodisation",
  "Ability Analysis",
  "Individual Player Development",
];

export default function AboutCoach() {
  return (
    <section
      data-testid="coach-section"
      className="relative py-24 sm:py-32 bg-[#0B132B] border-t border-white/5"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Photo frame */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div
              data-testid="coach-photo-frame"
              className="relative border border-[#FFC107]/50 p-3 bg-[#131E3A]/60"
            >
              <img
                src={COACH_IMG}
                alt="Sanjay Mullasseri — BCCI Level 3 Coach"
                className="w-full h-[520px] object-cover object-top"
                loading="lazy"
              />
              <div className="absolute -bottom-4 -right-4 bg-[#FFC107] text-[#0B132B] px-4 py-2 font-heading text-sm font-bold tracking-wider uppercase">
                BCCI Level 3
              </div>
            </div>

            <div
              data-testid="coach-name-card"
              className="mt-7 border border-white/10 bg-[#131E3A]/60 p-5"
            >
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#FFC107]">
                Your Coach
              </p>
              <h3 className="font-heading mt-2 text-2xl font-black uppercase text-white leading-tight">
                Sanjay Mullasseri
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                BCCI Certified Level 3 Coach · Coach Educator, BCCI CoE
              </p>
            </div>
          </div>

          {/* Bio */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FFC107]">
              About your coach
            </p>
            <h2 className="font-heading mt-4 text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white leading-[1.05]">
              Sanjay Mullasseri — bringing modern, science-based coaching to
              India.
            </h2>

            <div
              data-testid="coach-bio"
              className="mt-7 space-y-5 text-base sm:text-[17px] text-slate-300 leading-relaxed"
            >
              <p>
                Sanjay Mullasseri is a former First-Class cricketer who
                represented <span className="text-white font-semibold">Tamil Nadu for eight seasons</span>. His
                journey through competitive cricket gave him a deep
                understanding of the technical, tactical, and mental demands of
                high-performance sport.
              </p>
              <p>
                Following his playing career, Sanjay transitioned into coaching
                and served as a coach with the{" "}
                <span className="text-white font-semibold">
                  Tamil Nadu Men's Senior Team for five years
                </span>
                , working closely with elite players to develop their skills,
                improve performance, and prepare for top-level cricket.
              </p>
              <p>
                Today, Sanjay is a{" "}
                <span className="text-white font-semibold">
                  BCCI Certified Level 3 Coach
                </span>{" "}
                and a{" "}
                <span className="text-white font-semibold">
                  Coach Educator with the BCCI Centre of Excellence (CoE)
                </span>
                , where he plays an important role in developing the next
                generation of cricket coaches across India. His passion lies not
                only in coaching players but also in empowering coaches with
                modern, science-based methods.
              </p>
              <p>
                What sets Sanjay apart is his commitment to integrating
                technology, performance science, and human development into the
                coaching process — combining technical excellence with mental
                resilience and behavioural understanding.
              </p>
              <p>
                To strengthen his coaching framework, he has earned
                certifications in{" "}
                <span className="text-white font-semibold">
                  Neuro-Linguistic Programming (NLP), Sports Psychology, and
                  Biomechanics
                </span>{" "}
                — enabling a holistic approach to player and coach development.
              </p>
              <p>
                Today, Sanjay is on a mission to help aspiring cricket coaches,
                former players, academy owners, and parents embrace{" "}
                <span className="text-[#FFC107] font-semibold">
                  High-Tech Coaching in the Modern Era
                </span>
                . Through his education programs, workshops, and mentoring
                initiatives, he continues to shape the future of cricket
                coaching in India.
              </p>
            </div>

            {/* Expertise chips */}
            <div className="mt-10">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#FFC107]">
                Areas of Expertise
              </p>
              <ul
                data-testid="coach-expertise"
                className="mt-4 flex flex-wrap gap-2"
              >
                {EXPERTISE.map((e) => (
                  <li
                    key={e}
                    className="text-xs sm:text-sm font-semibold text-white border border-white/15 bg-[#131E3A]/70 px-3.5 py-2"
                  >
                    {e}
                  </li>
                ))}
              </ul>
            </div>

            {/* Credentials */}
            <div className="mt-10">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#FFC107]">
                Credentials
              </p>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CREDENTIALS.map((c, i) => (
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
      </div>
    </section>
  );
}
