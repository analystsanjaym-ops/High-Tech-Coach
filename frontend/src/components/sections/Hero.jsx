import { useEffect, useRef } from "react";
import { ArrowRight, ShieldCheck, Sparkles, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

const HERO_IMG =
  "https://images.pexels.com/photos/32945758/pexels-photo-32945758.jpeg";

export default function Hero({ onRegister }) {
  const ref = useRef(null);

  useEffect(() => {
    // Smooth parallax on hero image
    const onScroll = () => {
      if (!ref.current) return;
      const y = Math.min(window.scrollY * 0.15, 80);
      ref.current.style.transform = `translateY(${y}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      data-testid="hero-section"
      className="relative isolate overflow-hidden min-h-[92vh] flex items-center"
    >
      {/* Background image w/ heavy dark blue overlay */}
      <div className="absolute inset-0 -z-10">
        <div
          ref={ref}
          className="absolute inset-0 bg-center bg-cover will-change-transform"
          style={{ backgroundImage: `url(${HERO_IMG})` }}
        />
        <div className="absolute inset-0 bg-[#0B132B]/90" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0B132B]/40 to-[#0B132B]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10 py-24 lg:py-32">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7 fade-up">
            <div
              data-testid="hero-overline"
              className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#FFC107]/40 text-[#FFC107] text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase"
            >
              <Sparkles className="h-3.5 w-3.5" /> Free · 5-Day WhatsApp Class
            </div>

            <h1
              data-testid="hero-title"
              className="font-heading mt-6 text-4xl sm:text-5xl lg:text-6xl font-black uppercase text-white leading-[1.05]"
            >
              5-Day WhatsApp Class for{" "}
              <span className="text-[#FFC107]">Aspiring Cricket Coaches</span>
            </h1>

            <p
              data-testid="hero-subtitle"
              className="mt-6 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed"
            >
              Learn the secrets of high-tech coaching in the modern era —
              biomechanics, video analysis, psychology and session craft. Taught
              by <span className="text-white font-semibold">Sanjay Mullasseri</span>, BCCI Certified Level 3 Coach &
              Coach Educator at the BCCI Centre of Excellence.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button
                data-testid="hero-register-button"
                onClick={onRegister}
                className="rounded-none h-12 px-7 bg-[#FFC107] text-[#0B132B] hover:bg-[#E0A800] font-bold tracking-wide text-sm uppercase shadow-none transition-transform hover:scale-[1.02]"
              >
                Register Now <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <a
                data-testid="hero-curriculum-link"
                href="#curriculum"
                className="text-sm font-semibold tracking-wide uppercase text-white/80 hover:text-[#FFC107] transition-colors border-b border-white/20 hover:border-[#FFC107] pb-0.5"
              >
                See the 5-Day Plan
              </a>
            </div>

            {/* Trust strip */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
              <TrustItem
                icon={<ShieldCheck className="h-4 w-4" />}
                label="BCCI Level 3 Coach"
                testId="trust-level3"
              />
              <TrustItem
                icon={<Trophy className="h-4 w-4" />}
                label="BCCI CoE Coach Educator"
                testId="trust-educator"
              />
              <TrustItem
                icon={<Sparkles className="h-4 w-4" />}
                label="100% Free · No Spam"
                testId="trust-free"
              />
            </div>
          </div>

          {/* Right: floating stat / proof card */}
          <div className="lg:col-span-5 fade-up delay-200">
            <div
              data-testid="hero-stat-card"
              className="relative border border-white/10 bg-[#131E3A]/70 backdrop-blur p-7 sm:p-9"
            >
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FFC107]">
                Why this class
              </p>
              <h3 className="font-heading mt-3 text-2xl sm:text-3xl font-bold text-white leading-tight">
                Build coaching authority — without guesswork.
              </h3>

              <div className="mt-7 grid grid-cols-3 gap-5 border-t border-white/10 pt-7">
                <Stat value="5" label="Days" />
                <Stat value="0₹" label="Cost" />
                <Stat value="15m" label="A day" />
              </div>

              <p className="mt-7 text-sm text-slate-300 leading-relaxed">
                Each day, a focused lesson lands on your WhatsApp. Watch, apply,
                and get clarity on what modern coaching really looks like.
              </p>

              <div className="mt-7 flex items-center gap-3 text-xs text-slate-400">
                <span className="inline-block h-2 w-2 rounded-full bg-[#25D366] animate-pulse" />
                Next batch starting soon — limited seats
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustItem({ icon, label, testId }) {
  return (
    <div
      data-testid={testId}
      className="flex items-center gap-2.5 text-[13px] text-slate-300"
    >
      <span className="grid place-items-center h-7 w-7 border border-[#FFC107]/40 text-[#FFC107]">
        {icon}
      </span>
      <span className="font-semibold">{label}</span>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div>
      <div className="font-heading text-3xl sm:text-4xl font-black text-[#FFC107] leading-none">
        {value}
      </div>
      <div className="mt-1.5 text-[11px] font-bold tracking-[0.2em] uppercase text-slate-400">
        {label}
      </div>
    </div>
  );
}
