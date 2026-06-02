import { useState, forwardRef } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/content";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const STATIC_MODE = process.env.REACT_APP_STATIC_MODE === "true";
const FORMSPREE_ENDPOINT = process.env.REACT_APP_FORMSPREE_ENDPOINT || "";

const ROLES = [
  "Aspiring Cricket Coach",
  "Retired Player",
  "Academy Owner / Coach",
  "Parent of a Player",
  "Other",
];

const RegistrationForm = forwardRef(function RegistrationForm(_props, ref) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    role: "",
    city: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.role) {
      toast.error("Please fill your name, phone number and role.");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        name: form.name.trim(),
        phone: form.phone.trim(),
        role: form.role,
      };
      if (form.email.trim()) payload.email = form.email.trim();
      if (form.city.trim()) payload.city = form.city.trim();

      if (STATIC_MODE) {
        // Static (GitHub Pages) mode — no FastAPI backend available.
        // Optionally forward to Formspree if configured, then redirect to WhatsApp.
        if (FORMSPREE_ENDPOINT) {
          try {
            await axios.post(FORMSPREE_ENDPOINT, payload, {
              headers: { Accept: "application/json" },
            });
          } catch (_) {
            // Non-fatal — still continue to WhatsApp redirect
          }
        }
      } else {
        await axios.post(`${API}/leads`, payload);
      }

      toast.success("Registered! Redirecting to WhatsApp…");
      setDone(true);

      const msg = `Hi Coach! I just registered for the 5-Day WhatsApp Class. Name: ${form.name}. Role: ${form.role}. Please add me to the group.`;
      const link = buildWhatsAppLink(msg);

      setTimeout(() => {
        window.open(link, "_blank", "noopener,noreferrer");
      }, 700);
    } catch (err) {
      const detail = err?.response?.data?.detail;
      toast.error(
        Array.isArray(detail)
          ? detail[0]?.msg || "Registration failed."
          : detail || "Could not register. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="register"
      ref={ref}
      data-testid="registration-section"
      className="relative py-24 sm:py-32 bg-[#0B132B] border-t border-white/5"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left blurb */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FFC107]">
              Register · Free
            </p>
            <h2 className="font-heading mt-4 text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white leading-[1.05]">
              Save your seat in the next 5-Day batch.
            </h2>
            <p className="mt-5 text-base text-slate-300 leading-relaxed">
              Drop your details — we’ll add you to the WhatsApp class. You’ll be
              redirected to WhatsApp to confirm your spot.
            </p>

            <ul className="mt-8 space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 bg-[#FFC107]" /> No fees, no upsell
              </li>
              <li className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 bg-[#FFC107]" /> 15 minutes per day
              </li>
              <li className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 bg-[#FFC107]" /> Direct from a Level 3 Coach
              </li>
            </ul>
          </div>

          {/* Form */}
          <form
            data-testid="registration-form"
            onSubmit={onSubmit}
            className="lg:col-span-7 border border-white/10 bg-[#131E3A]/60 p-7 sm:p-10 space-y-5"
          >
            <Field label="Full Name *" htmlFor="reg-name">
              <Input
                id="reg-name"
                data-testid="registration-form-name"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your full name"
                className="bg-[#0B132B]/60 border-white/20 text-white placeholder:text-slate-500 rounded-none h-12 focus-visible:ring-[#FFC107] focus-visible:ring-2"
              />
            </Field>

            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="WhatsApp Number *" htmlFor="reg-phone">
                <Input
                  id="reg-phone"
                  data-testid="registration-form-phone"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder="+91 XXXXXXXXXX"
                  inputMode="tel"
                  className="bg-[#0B132B]/60 border-white/20 text-white placeholder:text-slate-500 rounded-none h-12 focus-visible:ring-[#FFC107] focus-visible:ring-2"
                />
              </Field>
              <Field label="Email (optional)" htmlFor="reg-email">
                <Input
                  id="reg-email"
                  type="email"
                  data-testid="registration-form-email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="you@example.com"
                  className="bg-[#0B132B]/60 border-white/20 text-white placeholder:text-slate-500 rounded-none h-12 focus-visible:ring-[#FFC107] focus-visible:ring-2"
                />
              </Field>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="I am a... *" htmlFor="reg-role">
                <Select
                  value={form.role}
                  onValueChange={(v) => update("role", v)}
                >
                  <SelectTrigger
                    id="reg-role"
                    data-testid="registration-form-role"
                    className="bg-[#0B132B]/60 border-white/20 text-white rounded-none h-12 focus:ring-[#FFC107] focus:ring-2"
                  >
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#131E3A] border-white/10 text-white">
                    {ROLES.map((r) => (
                      <SelectItem
                        key={r}
                        value={r}
                        data-testid={`registration-form-role-${r.replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="City (optional)" htmlFor="reg-city">
                <Input
                  id="reg-city"
                  data-testid="registration-form-city"
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  placeholder="e.g. Mumbai"
                  className="bg-[#0B132B]/60 border-white/20 text-white placeholder:text-slate-500 rounded-none h-12 focus-visible:ring-[#FFC107] focus-visible:ring-2"
                />
              </Field>
            </div>

            <Button
              data-testid="registration-form-submit"
              type="submit"
              disabled={submitting || done}
              className="w-full rounded-none h-13 py-3.5 bg-[#FFC107] text-[#0B132B] hover:bg-[#E0A800] font-bold tracking-wide text-sm uppercase disabled:opacity-70 transition-transform hover:scale-[1.01]"
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Registering…
                </>
              ) : done ? (
                <>Opening WhatsApp…</>
              ) : (
                <>
                  Register & Continue on WhatsApp{" "}
                  <Send className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>

            <p className="text-xs text-slate-400 leading-relaxed">
              By registering, you agree to receive class updates on WhatsApp.
              Your details are kept private.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
});

function Field({ label, htmlFor, children }) {
  return (
    <div className="space-y-2">
      <Label
        htmlFor={htmlFor}
        className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-400"
      >
        {label}
      </Label>
      {children}
    </div>
  );
}

export default RegistrationForm;
