import { FormEvent, useEffect, useState } from "react";
import "./index.css";

type Reservation = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  note: string;
  status: "new" | "confirmed" | "cancelled";
};

const statusLabel = {
  new: "New",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
};

export default function Admin() {
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<"all" | Reservation["status"]>("all");

  async function loadReservations() {
    setLoading(true);
    try {
      const res = await fetch("/api/reservations");
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) throw new Error("Unable to load reservations");
      setReservations(await res.json());
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (authenticated) loadReservations();
  }, [authenticated]);

  async function login(e: FormEvent) {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) {
      setLoginError("Incorrect username or password. Please check your details and try again.");
      return;
    }
    setUsername("");
    setPassword("");
    setAuthenticated(true);
  }

  async function updateStatus(id: string, status: Reservation["status"]) {
    const res = await fetch(`/api/reservations?id=${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) await loadReservations();
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setReservations([]);
  }

  const visible = reservations.filter((r) => filter === "all" || r.status === filter);
  const newCount = reservations.filter((r) => r.status === "new").length;

  if (!authenticated) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-shell">
          <form onSubmit={login} className="admin-login-card">
            <div className="admin-eyebrow">CALA · ADMIN</div>
            <h1 className="admin-login-title">Reservations</h1>
            <p className="admin-login-copy">Sign in to view and manage table requests.</p>

            <label className="admin-field">
              <span>Username</span>
              <input
                className="admin-input"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                autoComplete="username"
                required
                autoFocus
              />
            </label>

            <label className="admin-field admin-password-field">
              <span>Admin password</span>
              <div className="admin-password-wrap">
                <input
                  className="admin-input admin-input-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  required
                />
                <button type="button" className="admin-show-password" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? "Hide password" : "Show password"}>
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </label>

            {loginError && <div className="admin-login-error" role="alert">{loginError}</div>}
            <button type="submit" className="admin-enter-button">Enter</button>
            <a href="/" className="admin-back-link">Back to website</a>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-10 border-b border-ink/10 bg-paper/95 px-5 py-5 backdrop-blur md:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5">
          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.32em] text-ink-3">CALA · Admin</p>
            <h1 className="mt-1 font-display text-3xl italic">Reservations</h1>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={loadReservations} className="border border-ink/20 px-4 py-2 font-label text-[10px] uppercase tracking-[0.2em]">Refresh</button>
            <button onClick={logout} className="border border-ink/20 px-4 py-2 font-label text-[10px] uppercase tracking-[0.2em]">Log out</button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 md:px-10 md:py-12">
        <div className="grid gap-4 sm:grid-cols-3">
          {(["all", "new", "confirmed"] as const).map((key) => (
            <button key={key} onClick={() => setFilter(key)} className={`border p-5 text-left ${filter === key ? "border-ink bg-ink text-paper" : "border-ink/10"}`}>
              <p className="font-label text-[10px] uppercase tracking-[0.25em]">{key === "all" ? "All requests" : key}</p>
              <p className="mt-2 font-display text-4xl">{key === "all" ? reservations.length : reservations.filter((r) => r.status === key).length}</p>
            </button>
          ))}
        </div>

        <div className="mt-10 flex items-end justify-between border-b border-ink/15 pb-4">
          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.25em] text-ink-3">Table requests</p>
            <p className="mt-2 font-body text-sm text-ink-2">{newCount} new request{newCount === 1 ? "" : "s"} waiting.</p>
          </div>
        </div>

        {loading ? <p className="py-12 font-body text-ink-3">Loading reservations…</p> : visible.length === 0 ? (
          <div className="border-b border-ink/10 py-16 text-center"><p className="font-display text-3xl italic">No reservations yet.</p></div>
        ) : (
          <div className="mt-4 space-y-4">
            {visible.map((r) => (
              <article key={r.id} className="border border-ink/10 bg-white/40 p-5 md:p-7">
                <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-display text-3xl italic">{r.name}</h2>
                      <span className="border border-ink/15 px-2 py-1 font-label text-[9px] uppercase tracking-[0.2em]">{statusLabel[r.status]}</span>
                    </div>
                    <p className="mt-3 font-label text-[11px] uppercase tracking-[0.18em] text-ink-3">{r.date} · {r.time} · {r.guests} guest{r.guests === "1" ? "" : "s"}</p>
                  </div>
                  <div className="flex gap-2">
                    {r.status !== "confirmed" && <button onClick={() => updateStatus(r.id, "confirmed")} className="border border-ink px-4 py-2 font-label text-[10px] uppercase tracking-[0.18em]">Confirm</button>}
                    {r.status !== "cancelled" && <button onClick={() => updateStatus(r.id, "cancelled")} className="border border-ink/20 px-4 py-2 font-label text-[10px] uppercase tracking-[0.18em]">Cancel</button>}
                    {r.status !== "new" && <button onClick={() => updateStatus(r.id, "new")} className="border border-ink/20 px-4 py-2 font-label text-[10px] uppercase tracking-[0.18em]">Mark new</button>}
                  </div>
                </div>
                <div className="mt-6 grid gap-5 border-t border-ink/10 pt-5 sm:grid-cols-3">
                  <div><p className="font-label text-[9px] uppercase tracking-[0.2em] text-ink-3">Email</p><a className="mt-1 block break-all font-body" href={`mailto:${r.email}`}>{r.email}</a></div>
                  <div><p className="font-label text-[9px] uppercase tracking-[0.2em] text-ink-3">Telephone</p><a className="mt-1 block font-body" href={`tel:${r.phone}`}>{r.phone || "—"}</a></div>
                  <div><p className="font-label text-[9px] uppercase tracking-[0.2em] text-ink-3">Received</p><p className="mt-1 font-body">{new Date(r.createdAt).toLocaleString()}</p></div>
                </div>
                {r.note && <div className="mt-5 border-t border-ink/10 pt-5"><p className="font-label text-[9px] uppercase tracking-[0.2em] text-ink-3">Guest note</p><p className="mt-2 font-body leading-7">{r.note}</p></div>}
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
