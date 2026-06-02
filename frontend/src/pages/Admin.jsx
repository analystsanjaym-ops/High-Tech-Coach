import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Loader2, LogOut, Users, CalendarClock, Phone, Mail, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const TOKEN_KEY = "ccc_admin_token";
const STATIC_MODE = process.env.REACT_APP_STATIC_MODE === "true";

export default function Admin() {
  if (STATIC_MODE) {
    return (
      <main
        data-testid="admin-static-disabled"
        className="min-h-screen grid place-items-center bg-[#0B132B] px-6 text-center"
      >
        <div className="max-w-lg border border-white/10 bg-[#131E3A]/60 p-8">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FFC107]">
            Admin · Static Mode
          </p>
          <h1 className="font-heading mt-3 text-3xl font-black uppercase text-white">
            Dashboard Unavailable Here
          </h1>
          <p className="mt-4 text-sm text-slate-300 leading-relaxed">
            This site is published as a static page on GitHub Pages, which does
            not run the backend. The admin leads dashboard is only available on
            the full Emergent-hosted version of this app.
          </p>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed">
            Tip: Configure a Formspree endpoint in <code className="text-[#FFC107]">.env.production</code>{" "}
            to receive lead submissions by email.
          </p>
          <a
            href="#/"
            className="mt-7 inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#FFC107] border-b border-[#FFC107]/40 hover:border-[#FFC107]"
          >
            ← Back to landing page
          </a>
        </div>
      </main>
    );
  }
  return <AdminDashboard />;
}

function AdminDashboard() {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || "");
  const [authed, setAuthed] = useState(Boolean(localStorage.getItem(TOKEN_KEY)));
  const [loading, setLoading] = useState(false);
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState({ total_leads: 0, today_leads: 0 });

  const headers = { Authorization: `Bearer ${token}` };

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [s, l] = await Promise.all([
        axios.get(`${API}/admin/stats`, { headers }),
        axios.get(`${API}/admin/leads`, { headers }),
      ]);
      setStats(s.data);
      setLeads(l.data);
    } catch (err) {
      if (err?.response?.status === 401) {
        toast.error("Session expired. Please log in.");
        logout();
      } else {
        toast.error("Failed to load leads.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authed) fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authed]);

  const login = async (e) => {
    e.preventDefault();
    if (!token.trim()) {
      toast.error("Enter the admin token.");
      return;
    }
    try {
      await axios.post(`${API}/admin/login`, { token: token.trim() });
      localStorage.setItem(TOKEN_KEY, token.trim());
      setAuthed(true);
      toast.success("Welcome back, Coach.");
    } catch {
      toast.error("Invalid admin token.");
    }
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken("");
    setAuthed(false);
    setLeads([]);
  };

  const fmt = (d) =>
    new Date(d).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  if (!authed) {
    return (
      <main
        data-testid="admin-login-page"
        className="min-h-screen grid place-items-center bg-[#0B132B] px-6"
      >
        <form
          onSubmit={login}
          className="w-full max-w-md border border-white/10 bg-[#131E3A]/60 p-8"
        >
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FFC107]">
            Admin Access
          </p>
          <h1 className="font-heading mt-3 text-3xl font-black uppercase text-white">
            Leads Dashboard
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            Enter the admin token to view registrations.
          </p>

          <div className="mt-7 space-y-2">
            <Label
              htmlFor="admin-token"
              className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-400"
            >
              Admin Token
            </Label>
            <Input
              id="admin-token"
              data-testid="admin-token-input"
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Enter token"
              className="bg-[#0B132B]/60 border-white/20 text-white placeholder:text-slate-500 rounded-none h-12 focus-visible:ring-[#FFC107] focus-visible:ring-2"
            />
          </div>

          <Button
            data-testid="admin-login-button"
            type="submit"
            className="mt-6 w-full rounded-none h-12 bg-[#FFC107] text-[#0B132B] hover:bg-[#E0A800] font-bold tracking-wide text-sm uppercase"
          >
            Login
          </Button>

          <a
            href="/"
            className="mt-5 block text-center text-xs text-slate-400 hover:text-[#FFC107] transition-colors"
          >
            ← Back to landing page
          </a>
        </form>
      </main>
    );
  }

  return (
    <main data-testid="admin-dashboard" className="min-h-screen bg-[#0B132B]">
      <header className="border-b border-white/10 bg-[#0B132B]/80 backdrop-blur sticky top-0 z-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-5 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#FFC107]">
              Admin
            </p>
            <h1 className="font-heading text-2xl font-black uppercase text-white">
              Registrations
            </h1>
          </div>
          <Button
            data-testid="admin-logout-button"
            onClick={logout}
            variant="ghost"
            className="rounded-none text-slate-300 hover:text-white hover:bg-white/5"
          >
            <LogOut className="h-4 w-4 mr-2" /> Logout
          </Button>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <StatCard
            icon={<Users className="h-5 w-5" />}
            label="Total Leads"
            value={stats.total_leads}
            testId="stat-total"
          />
          <StatCard
            icon={<CalendarClock className="h-5 w-5" />}
            label="Today"
            value={stats.today_leads}
            testId="stat-today"
          />
        </div>

        <div className="mt-10 border border-white/10 bg-[#131E3A]/40 overflow-hidden">
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-white">
              All Registrations
            </h2>
            <Button
              data-testid="admin-refresh-button"
              onClick={fetchAll}
              disabled={loading}
              variant="outline"
              className="rounded-none border-white/20 bg-transparent text-white hover:bg-white/5 hover:text-[#FFC107]"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Refresh"
              )}
            </Button>
          </div>

          {loading ? (
            <div className="py-16 grid place-items-center text-slate-400">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
          ) : leads.length === 0 ? (
            <div
              data-testid="admin-empty"
              className="py-20 text-center text-slate-400"
            >
              No registrations yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-[11px] font-bold tracking-[0.2em] uppercase text-slate-400 bg-white/5">
                  <tr>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3">Phone</th>
                    <th className="px-6 py-3">Email</th>
                    <th className="px-6 py-3">Role</th>
                    <th className="px-6 py-3">City</th>
                    <th className="px-6 py-3">Registered</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((l, i) => (
                    <tr
                      key={l.id}
                      data-testid={`admin-lead-row-${i}`}
                      className="border-t border-white/5 hover:bg-white/[0.03] transition-colors"
                    >
                      <td className="px-6 py-4 text-white font-semibold">
                        {l.name}
                      </td>
                      <td className="px-6 py-4 text-slate-300">
                        <span className="inline-flex items-center gap-2">
                          <Phone className="h-3.5 w-3.5 text-[#FFC107]" />
                          {l.phone}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-300">
                        {l.email ? (
                          <span className="inline-flex items-center gap-2">
                            <Mail className="h-3.5 w-3.5 text-[#FFC107]" />
                            {l.email}
                          </span>
                        ) : (
                          <span className="text-slate-600">—</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-slate-300">{l.role}</td>
                      <td className="px-6 py-4 text-slate-300">
                        {l.city ? (
                          <span className="inline-flex items-center gap-2">
                            <MapPin className="h-3.5 w-3.5 text-[#FFC107]" />
                            {l.city}
                          </span>
                        ) : (
                          <span className="text-slate-600">—</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-slate-400 whitespace-nowrap">
                        {fmt(l.created_at)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function StatCard({ icon, label, value, testId }) {
  return (
    <div
      data-testid={testId}
      className="border border-white/10 bg-[#131E3A]/60 p-6 flex items-center gap-5"
    >
      <div className="grid place-items-center h-12 w-12 border border-[#FFC107]/40 text-[#FFC107]">
        {icon}
      </div>
      <div>
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-400">
          {label}
        </p>
        <p className="font-heading text-3xl font-black text-white mt-1">
          {value}
        </p>
      </div>
    </div>
  );
}
