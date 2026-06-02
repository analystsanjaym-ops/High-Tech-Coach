import { MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { buildWhatsAppLink } from "@/lib/content";

export default function Footer() {
  return (
    <footer
      data-testid="footer"
      className="border-t border-white/10 bg-[#0B132B] py-12"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-3 gap-8 items-start">
        <div>
          <div className="font-heading text-xl font-black uppercase tracking-tight text-white">
            Coach Sanjay{" "}
            <span className="text-[#FFC107]">Mullasseri</span>
          </div>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-xs">
            BCCI Level 3 Coach & Coach Educator at the BCCI Centre of Excellence —
            helping coaches modernize their methods with biomechanics, video,
            psychology & performance science.
          </p>
        </div>

        <div>
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FFC107]">
            Connect
          </p>
          <a
            data-testid="footer-whatsapp-link"
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FFC107] transition-colors"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" /> Chat on
            WhatsApp
          </a>
        </div>

        <div>
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FFC107]">
            Quick Links
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            <li>
              <a
                href="#curriculum"
                className="hover:text-[#FFC107] transition-colors"
              >
                The 5-Day Plan
              </a>
            </li>
            <li>
              <a
                href="#register"
                className="hover:text-[#FFC107] transition-colors"
              >
                Register Now
              </a>
            </li>
            <li>
              <Link
                to="/admin"
                className="hover:text-[#FFC107] transition-colors"
              >
                Admin
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-10 border-t border-white/5 pt-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Sanjay Mullasseri. All rights reserved.
      </div>
    </footer>
  );
}
