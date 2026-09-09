import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";
import { Mark } from "./components/Logo";
import { dishGallery, hours, menu, menuIntro, times } from "./data";
import cove from "./assets/images/window.jpg";
import crudo from "./assets/images/crudo.jpg";
import dessert from "./assets/images/dessert.jpg";
import facade from "./assets/images/facade.jpg";
import fire from "./assets/images/fire.jpg";
import fish from "./assets/images/crudo.jpg";
import grotto from "./assets/images/grotto.jpg";
import hall from "./assets/images/hall.jpg";
import lamb from "./assets/images/fire.jpg";
import oysters from "./assets/images/crudo.jpg";
import table from "./assets/images/table.jpg";
import windowSea from "./assets/images/window.jpg";
import wine from "./assets/images/table.jpg";

const nav = [
  { href: "/house", label: "House" },
  { href: "/kitchen", label: "Kitchen" },
  { href: "#menu", label: "Menu" },
  { href: "/visit", label: "Visit" },
];

const menuLinks = [
  { href: "/", label: "All", id: null },
  { href: "/menu/drinks", label: "Drinks", id: "drinks" },
  { href: "/menu/desserts", label: "Desserts", id: "desserts" },
  { href: "/menu/mains", label: "Mains", id: "mains" },
  { href: "/menu/soups", label: "Soups", id: "soups" },
  { href: "/menu/salads", label: "Salads", id: "salads" },
  { href: "/menu/starters", label: "Starters", id: "starters" },
  { href: "/menu/archive", label: "Archive", id: "archive" },
  { href: "/menu/special", label: "Special", id: "special" },
  { href: "/menu/steaks", label: "Steaks", id: "steaks" },
  { href: "/menu/steak-sauces", label: "Steak Sauces", id: "steak-sauces" },
];

function todayISO() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function doorLine() {
  const now = new Date();
  const h = now.getHours();
  const inService = h >= 19 || h < 24;
  return inService ? "The door is open." : "We open at seven.";
}

function PageShell({ eyebrow, title, children, openReserve }: { eyebrow: string; title: ReactNode; children: ReactNode; openReserve: () => void }) {
  return (
    <div className="min-h-screen bg-paper pt-20">
      <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8 md:py-24 lg:px-12">
        <div className="border-b border-ink/15 pb-10">
          <p className="font-label text-[12px] uppercase tracking-[0.32em] text-ink-3">{eyebrow}</p>
          <h1 className="mt-5 max-w-5xl font-display text-6xl font-light leading-[0.92] md:text-8xl">{title}</h1>
        </div>
        {children}
        <button type="button" onClick={openReserve} className="mt-16 border border-ink px-8 py-3 font-label text-[12px] uppercase tracking-[0.28em] transition hover:bg-ink hover:text-paper">Reserve a table</button>
      </div>
    </div>
  );
}

function HousePage({ openReserve }: { openReserve: () => void }) {
  return <PageShell eyebrow="01 — The house" title={<>Carved, <span className="italic">not decorated.</span></>} openReserve={openReserve}>
    <div className="mt-12 grid gap-10 lg:grid-cols-12">
      <div className="relative min-h-[55vh] lg:col-span-7">
        <img src={hall} alt="The long hall at CALA" className="img-cover absolute inset-0" />
      </div>
      <div className="lg:col-span-5 lg:px-6">
        <p className="font-body text-lg leading-8 text-ink-2">Three rooms, one cliff. The Grotto looks west through holes the sea might have made. The Hall runs the length of the rock, a nave of stone and linen. You enter through the Face — the wall that still looks like the mountain.</p>
        <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-ink/15 pt-8">
          <div><dt className="font-label text-[11px] uppercase tracking-[0.28em] text-ink-3">Seats</dt><dd className="mt-2 font-display text-4xl italic">68</dd></div>
          <div><dt className="font-label text-[11px] uppercase tracking-[0.28em] text-ink-3">Kitchen</dt><dd className="mt-2 font-display text-4xl italic">Until 23:30</dd></div>
          <div><dt className="font-label text-[11px] uppercase tracking-[0.28em] text-ink-3">Last glass</dt><dd className="mt-2 font-display text-4xl italic">00:00</dd></div>
          <div><dt className="font-label text-[11px] uppercase tracking-[0.28em] text-ink-3">Closed</dt><dd className="mt-2 font-display text-4xl italic">Never</dd></div>
        </dl>
      </div>
    </div>
    <div className="mt-16 border-t border-ink/15 pt-10">
      <h2 className="font-display text-4xl italic">The rooms</h2>
      <p className="mt-4 max-w-2xl font-body text-lg leading-8 text-ink-2">The Grotto, the Hall, and the Face each have their own rhythm. Tables are held for the evening, not turned.</p>
    </div>
  </PageShell>;
}

function KitchenPage({ openReserve }: { openReserve: () => void }) {
  return <PageShell eyebrow="02 — The kitchen" title={<>Wood, salt, <span className="italic">and whatever came in.</span></>} openReserve={openReserve}>
    <div className="mt-12 grid gap-10 lg:grid-cols-2">
      <div className="relative min-h-[60vh]"><img src={fire} alt="Whole fish over the wood fire" className="img-cover absolute inset-0" /></div>
      <div className="flex flex-col justify-center lg:px-10">
        <p className="font-body text-lg leading-8 text-ink-2">Elisabet Servera runs a small line. There is a grill, a plancha, a pot for the suquet. No brigade to speak of. The rice is started when you sit down, which is why it takes the time it takes. Local bottles first — then the peninsula, then whoever is making something we want to drink.</p>
        <blockquote className="mt-10 border-l border-ink/20 pl-5 font-display text-2xl italic leading-snug">“I would rather take a fish off the menu than cook one that waited.”</blockquote>
        <p className="mt-3 font-label text-[11px] uppercase tracking-[0.25em] text-ink-3">— E. Servera, kitchen</p>
      </div>
    </div>
  </PageShell>;
}

function VisitPage({ openReserve }: { openReserve: () => void }) {
  return <PageShell eyebrow="05 — Finding us" title={<>An evening <span className="italic">by the ocean.</span></>} openReserve={openReserve}>
    <div className="mt-12 grid gap-10 lg:grid-cols-12">
      <div className="relative min-h-[55vh] lg:col-span-7"><img src={cove} alt="The cove below the restaurant" className="img-cover absolute inset-0" /></div>
      <div className="lg:col-span-5 lg:px-6">
        <p className="font-body text-lg leading-8 text-ink-2">Càla Restaurant, Coral Towers, Shop: 9,10, Emaar Oceanfront, D.H.A. Phase 8 Zone D, Karachi, Pakistan 75500</p>
        <div className="mt-12 border-t border-ink/15 pt-8">
          {hours.map((row) => <div key={row.day} className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-3"><span className="font-label text-[13px] uppercase tracking-[0.22em]">{row.day}</span><span className="font-display text-xl italic">19:00 – 00:00</span></div>)}
        </div>
        <div className="mt-10"><p className="font-label text-[11px] uppercase tracking-[0.25em] text-ink-3">Telephone</p><a href="tel:+923001302252" className="link-line mt-2 inline-block font-display text-2xl italic">+92 300 1302252</a></div>
      </div>
    </div>
  </PageShell>;
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [dateVal, setDateVal] = useState("");
  const status = useMemo(() => doorLine(), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onPopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function goToMenu(path: string) {
    if (path === "/") {
      window.history.pushState({}, "", "/#menu");
      setCurrentPath("/");
      window.setTimeout(() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" }), 0);
      return;
    }
    window.history.pushState({}, "", path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const categoryId = currentPath.startsWith("/menu/")
    ? currentPath.replace("/menu/", "").replace(/\/$/, "")
    : null;
  const category = categoryId ? menu.find((course) => course.id === categoryId) : null;


  function onReserve(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    fetch("/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: String(data.get("name") || ""),
        email: String(data.get("email") || ""),
        phone: String(data.get("phone") || ""),
        date: String(data.get("date") || ""),
        time: String(data.get("time") || ""),
        guests: String(data.get("guests") || ""),
        note: String(data.get("note") || ""),
      }),
    }).then((response) => {
      if (!response.ok) throw new Error("Reservation failed");
      setSent(true);
    }).catch(() => {
      window.alert("We could not send the reservation. Please call the restaurant.");
    });
  }

  function openReserve() {
    setMenuOpen(false);
    setSent(false);
    window.history.pushState({}, "", "/reserve");
    setCurrentPath("/reserve");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goToPage(path: string) {
    setMenuOpen(false);
    window.history.pushState({}, "", path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="bg-paper text-ink">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled || menuOpen || currentPath !== "/"
            ? "border-b border-ink/10 bg-paper/95 text-ink"
            : "border-b border-transparent bg-transparent text-paper"
        }`}
      >
        <div className="flex items-end justify-between px-5 py-4 md:px-8 lg:px-12">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              window.history.pushState({}, "", "/");
              setCurrentPath("/");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex shrink-0 items-end gap-3"
            aria-label="CALA home"
          >
            <Mark className="h-11 w-9 shrink-0 md:h-12 md:w-10" />
            <span className="mb-0.5 hidden font-label text-[11px] font-medium uppercase tracking-[0.42em] sm:block">
              Cala
            </span>
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {nav.map((item) => item.label !== "Menu" ? (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => { e.preventDefault(); goToPage(item.href); }}
                className="link-line font-label text-[13px] font-medium uppercase tracking-[0.28em]"
              >
                {item.label}
              </a>
            ) : (
              <div key="menu-nav" className="group relative shrink-0 py-3">
                <a
                  href="/#menu"
                  onClick={(e) => { e.preventDefault(); goToMenu("/"); }}
                  className="link-line whitespace-nowrap font-label text-[13px] font-medium uppercase tracking-[0.28em]"
                >
                  Menu
                </a>
                <div className="pointer-events-none invisible absolute left-1/2 top-full z-[70] w-56 -translate-x-1/2 translate-y-2 border border-ink/10 bg-paper/98 p-2 opacity-0 shadow-xl transition-all duration-300 ease-out group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {menuLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); goToMenu(link.href); }}
                      className="block px-4 py-3 font-label text-[11px] uppercase tracking-[0.24em] text-ink-2 transition hover:bg-ink hover:text-paper"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={openReserve}
              className="shrink-0 whitespace-nowrap font-label text-[13px] font-medium uppercase tracking-[0.22em] underline decoration-current/40 underline-offset-[6px] transition hover:decoration-current"
            >
              A table
            </button>
          </nav>

          <button
            type="button"
            className="font-label text-[13px] font-medium uppercase tracking-[0.28em] md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
          >
            {menuOpen ? "Close" : "Index"}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="paper-grain fixed inset-0 z-40 bg-paper text-ink md:hidden">
          <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
            <div className="flex flex-col gap-5">
              {nav.map((item) => item.label !== "Menu" ? (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); goToPage(item.href); }}
                  className="font-display text-5xl italic leading-none"
                >
                  {item.label}
                </a>
              ) : (
                <div key="mobile-menu-links" className="flex flex-col gap-3 border-y border-ink/10 py-4">
                  <p className="font-label text-[11px] uppercase tracking-[0.28em] text-ink-3">Menu</p>
                  {menuLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); setMenuOpen(false); goToMenu(link.href); }}
                      className="font-display text-3xl italic leading-none"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              ))}
              <button
                type="button"
                onClick={openReserve}
                className="mt-4 text-left font-display text-5xl italic leading-none"
              >
                A table
              </button>
            </div>
            <p className="font-label text-sm uppercase tracking-[0.25em] text-ink-3">
              Karachi, Pakistan
              <br />
              Dinner 19:00 — 00:00
            </p>
          </div>
        </div>
      )}

      <main id="top">
        {currentPath === "/house" ? (
          <HousePage openReserve={openReserve} />
        ) : currentPath === "/kitchen" ? (
          <KitchenPage openReserve={openReserve} />
        ) : currentPath === "/visit" ? (
          <VisitPage openReserve={openReserve} />
        ) : currentPath === "/reserve" ? (
          <section className="paper-grain min-h-screen bg-paper px-5 pb-24 pt-32 md:px-8 md:pb-32 md:pt-40 lg:px-12">
            <div className="mx-auto max-w-5xl">
              <div className="mb-10 flex items-center justify-between border-b border-ink/15 pb-5">
                <a href="/" onClick={(e) => { e.preventDefault(); window.history.pushState({}, "", "/"); setCurrentPath("/"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="whitespace-nowrap font-label text-[11px] uppercase tracking-[0.28em]">Back to CALA</a>
                <span className="whitespace-nowrap font-label text-[11px] uppercase tracking-[0.22em] text-ink-3">A table</span>
              </div>
              <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr]">
                <div>
                  <p className="font-label text-[12px] uppercase tracking-[0.32em] text-gold">Reservations</p>
                  <h1 className="mt-5 font-display text-6xl font-light leading-[0.9] md:text-8xl">Name a <span className="italic">night.</span></h1>
                  <p className="mt-7 max-w-xl font-body text-lg leading-8 text-ink-2">Choose your date and time and send us a request. Our team will review the request and manage it through the CALA reservations desk.</p>
                  <div className="mt-10 border-t border-ink/15 pt-8">
                    <p className="font-label text-[11px] uppercase tracking-[0.25em] text-ink-3">Restaurant</p>
                    <p className="mt-3 font-display text-2xl italic leading-8">Càla Restaurant, Coral Towers, Shop: 9,10, Emaar Oceanfront, D.H.A. Phase 8 Zone D, Karachi, Pakistan 75500</p>
                  </div>
                  <div className="mt-8 border-t border-ink/15 pt-8">
                    <p className="font-label text-[11px] uppercase tracking-[0.25em] text-ink-3">Opening hours</p>
                    <p className="mt-3 font-display text-3xl italic">Every day · 19:00 — 00:00</p>
                  </div>
                </div>
                <div className="border border-ink/15 p-6 md:p-8">
                  {sent ? (
                    <div className="py-8">
                      <p className="font-label text-[11px] uppercase tracking-[0.25em] text-gold">Request received</p>
                      <h2 className="mt-4 font-display text-5xl font-light italic">We have your note.</h2>
                      <p className="mt-5 font-body text-lg leading-8 text-ink-2">Your reservation request has been sent to CALA. We will review the request and contact you using the details provided.</p>
                      <a href="/" onClick={(e) => { e.preventDefault(); window.history.pushState({}, "", "/"); setCurrentPath("/"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="mt-8 inline-block border border-ink px-7 py-3 font-label text-[12px] uppercase tracking-[0.28em]">Back to website</a>
                    </div>
                  ) : (
                    <form onSubmit={onReserve} className="flex flex-col gap-7">
                      <label className="field"><span>Name</span><input name="name" required autoComplete="name" /></label>
                      <div className="grid gap-7 sm:grid-cols-2">
                        <label className="field"><span>Email</span><input name="email" type="email" required autoComplete="email" /></label>
                        <label className="field"><span>Telephone</span><input name="phone" type="tel" required autoComplete="tel" /></label>
                      </div>
                      <div className="grid gap-7 sm:grid-cols-3">
                        <label className="field"><span>Date</span><input name="date" type="date" required min={todayISO()} value={dateVal} onChange={(e) => setDateVal(e.target.value)} /></label>
                        <label className="field"><span>Time</span><select name="time" required defaultValue="20:00">{times.map((t) => <option key={t} value={t}>{t}</option>)}</select></label>
                        <label className="field"><span>Guests</span><select name="guests" required defaultValue="2">{[1,2,3,4,5,6,7,8].map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
                      </div>
                      <label className="field"><span>A note, if you like</span><textarea name="note" placeholder="The window, an occasion, a dislike…" /></label>
                      <label className="reservation-policy text-sm text-ink-2">
                        <input type="checkbox" required />
                        <span>I have read and accept the booking policy below.</span>
                      </label>
                      <button type="submit" className="mt-1 border border-ink px-8 py-4 font-label text-[12px] uppercase tracking-[0.32em] transition hover:bg-ink hover:text-paper">Send the request</button>
                    </form>
                  )}
                </div>
              </div>
              <div className="mt-16 border-t border-ink/15 pt-10">
                <p className="font-label text-[11px] uppercase tracking-[0.28em] text-gold">Booking policy</p>
                <div className="mt-7 grid gap-8 md:grid-cols-3">
                  <div><h3 className="font-display text-2xl italic">Reservation Timings</h3><p className="mt-3 font-body leading-7 text-ink-2">Your table will be held for up to 30 minutes past your reserved time. As we operate on carefully curated seating slots, we may need to release the reservation beyond this window.</p></div>
                  <div><h3 className="font-display text-2xl italic">Kitchen Hours</h3><p className="mt-3 font-body leading-7 text-ink-2">Our kitchen closes at 11:30 PM, with the last reservation accepted at 11:00 PM to allow you the full experience at a comfortable pace.</p></div>
                  <div><h3 className="font-display text-2xl italic">Guest Policy</h3><p className="mt-3 font-body leading-7 text-ink-2">To maintain a calm and refined dining environment, children strictly above the age of 10 are welcome.</p></div>
                </div>
              </div>
            </div>
          </section>
        ) : category ? (
          <section className="paper-grain min-h-screen bg-paper px-5 pb-24 pt-32 md:px-8 md:pb-32 md:pt-40 lg:px-12">
            <div className="mx-auto max-w-[1200px]">
              <a
                href="/#menu"
                onClick={(e) => { e.preventDefault(); goToMenu("/"); }}
                className="font-label text-[11px] uppercase tracking-[0.3em] text-ink-3 transition hover:text-ink"
              >
                ← Full menu
              </a>
              <div className="mt-10 border-b border-ink/15 pb-10">
                <p className="font-label text-[11px] uppercase tracking-[0.28em] text-ink-3">
                  {category.num}
                </p>
                <h1 className="mt-3 font-display text-6xl font-light italic md:text-8xl">
                  {category.title}
                </h1>
                <p className="mt-5 max-w-3xl font-body text-lg italic leading-8 text-ink-3">
                  {category.note}
                </p>
                {category.availability && (
                  <p className="mt-5 font-body text-sm italic text-ink-3">Please ask your server about availability.</p>
                )}
              </div>

              <div className="mt-12">
                {"groups" in category && category.groups ? (
                  <div className="space-y-14">
                    {category.groups.map((group) => (
                      <div key={group.title}>
                        <h2 className="font-display text-3xl italic md:text-4xl">{group.title}</h2>
                        {group.subtitle && <p className="mt-1 font-body italic text-ink-3">{group.subtitle}</p>}
                        <div className="mt-5">
                          {group.items.map((item) => (
                            <div key={item.name} className="border-b border-ink/10 py-6 last:border-b-0">
                              <div className="flex items-start justify-between gap-5">
                                <div>
                                  <p className="font-display text-lg leading-tight md:text-xl">{item.name}</p>
                                  {item.subtitle && <p className="mt-1 font-display text-base italic text-ink-2">{item.subtitle}</p>}
                                </div>
                                {item.price && <p className="whitespace-nowrap font-label text-[15px] tracking-[0.08em] text-ink-2">{item.price}</p>}
                              </div>
                              {item.desc && <p className="mt-3 max-w-4xl text-sm leading-7 text-ink-2 md:text-[15px]">{item.desc}</p>}
                              {item.allergens && <p className="mt-3 font-label text-[10px] uppercase leading-5 tracking-[0.08em] text-ink-3">Allergens: {item.allergens}</p>}
                            </div>
                          ))}
                        </div>
                        {group.description && <p className="mt-5 max-w-4xl font-body italic leading-7 text-ink-3">{group.description}</p>}
                        {group.allergens && <p className="mt-3 font-label text-[10px] uppercase leading-5 tracking-[0.08em] text-ink-3">Allergens: {group.allergens}</p>}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid gap-x-16 md:grid-cols-2">
                    {category.items.map((item) => (
                      <article key={item.name} className="border-b border-ink/10 py-8">
                        <div className="flex items-start justify-between gap-5">
                          <div>
                            <h2 className="font-display text-2xl leading-tight md:text-3xl">{item.name}</h2>
                            {item.subtitle && <p className="mt-1 font-display text-base italic text-ink-2">{item.subtitle}</p>}
                          </div>
                          <p className="whitespace-nowrap font-label text-[15px] tracking-[0.08em] text-ink-2">{item.price}</p>
                        </div>
                        {item.desc && <p className="mt-4 text-sm leading-7 text-ink-2 md:text-[15px]">{item.desc}</p>}
                        {item.allergens && <p className="mt-4 font-label text-[10px] uppercase leading-5 tracking-[0.08em] text-ink-3">Allergens: {item.allergens}</p>}
                      </article>
                    ))}
                  </div>
                )}
                {category.description && <p className="mt-10 max-w-4xl border-t border-ink/15 pt-8 font-display text-xl italic leading-8 text-ink-2">{category.description}</p>}
                {"setPrice" in category && category.setPrice && <p className="mt-5 font-label text-[14px] uppercase tracking-[0.18em]">{category.setPrice}</p>}
              </div>

              <div className="mt-16 flex flex-wrap gap-3 border-t border-ink/15 pt-8">
                {menuLinks.filter((link) => link.id && link.id !== category.id).map((link) => (
                  <a key={link.label} href={link.href} onClick={(e) => { e.preventDefault(); goToMenu(link.href); }} className="border border-ink/20 px-4 py-2 font-label text-[10px] uppercase tracking-[0.2em] transition hover:bg-ink hover:text-paper">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </section>
        ) : (
        <>
        <section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink">
          <img
            src={grotto}
            alt="The dining room carved from sandstone, looking toward the sea"
            className="img-cover hero-zoom absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/10 to-ink/25" />

          <p className="absolute left-5 top-[48%] hidden origin-left -translate-y-1/2 font-display text-[11px] uppercase tracking-[0.55em] text-paper/80 md:left-8 md:block lg:left-12">
            Stone · Sea · Fire
          </p>

          <div className="absolute inset-x-5 bottom-8 md:inset-x-8 lg:inset-x-12 lg:bottom-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <h1 className="font-display text-[26vw] font-light leading-[0.72] tracking-[-0.045em] text-paper md:text-[9.5rem] lg:text-[11.5rem]">
                  Cala
                </h1>
                <p className="mt-4 max-w-sm font-body text-base italic text-paper/80 md:text-lg">
                  A room cut from the rock. A table facing the water.
                </p>
              </div>
              <div className="font-label text-[12px] uppercase tracking-[0.28em] text-paper/75 md:text-right">
                <p>Karachi, Pakistan</p>
                <p className="mt-1">{status}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="paper-grain relative overflow-hidden bg-paper px-5 py-20 md:px-8 md:py-28 lg:px-12">
          <div className="relative z-[3] mx-auto max-w-[1400px]">
            <div className="flex items-baseline justify-between gap-6 border-b border-ink/15 pb-6">
              <p className="font-label text-[12px] uppercase tracking-[0.32em] text-ink-3">
                Est. 2019 · Karachi · Emaar Oceanfront
              </p>
              <p className="hidden font-label text-[12px] uppercase tracking-[0.32em] text-ink-3 sm:block">
                Karachi · Pakistan
              </p>
            </div>

            <p className="mt-12 max-w-4xl font-display text-[2.05rem] font-light leading-[1.15] tracking-[-0.02em] md:mt-16 md:text-6xl lg:text-[4.4rem]">
              We took a hole in the cliff
              <span className="italic text-stone-2"> and made a room.</span>
              <br />
              The boats come in at four. The menu is written at five.
              Doors at seven.
            </p>

            <div className="mt-16 grid gap-10 md:grid-cols-12 md:gap-8">
              <p className="font-body text-[1.05rem] leading-8 text-ink-2 md:col-span-5 md:text-lg md:leading-9">
                CALA is a destination for slow evenings by the water. Inside, the room is
                warm, intimate, and deliberately restrained. We cook with a sense
                of place, building each course around ingredients, memory, and
                the rhythm of the evening.
              </p>
              <p className="font-body text-[1.05rem] leading-8 text-ink-2 md:col-span-5 md:col-start-8 md:text-lg md:leading-9">
                It is not a large restaurant. Tables are held for the evening,
                not turned. If you want the window, say so when you write. If
                you want to be left alone, say that too. We are better at both
                than at describing ourselves.
              </p>
            </div>
          </div>
        </section>

        <section id="house" className="scroll-mt-0 bg-ink text-paper">
          <div className="grid lg:grid-cols-12">
            <div className="relative min-h-[70vh] lg:col-span-7 lg:min-h-screen">
              <img
                src={hall}
                alt="The long hall, sandstone ceiling over white tables"
                className="img-cover absolute inset-0"
              />
            </div>
            <div className="flex flex-col justify-between px-5 py-16 md:px-10 lg:col-span-5 lg:px-12 lg:py-24">
              <div>
                <p className="font-label text-[12px] uppercase tracking-[0.32em] text-gold">
                  01 — The house
                </p>
                <h2 className="mt-6 font-display text-5xl font-light leading-[0.95] md:text-6xl">
                  Carved,
                  <br />
                  <span className="italic">not decorated.</span>
                </h2>
                <p className="mt-8 max-w-md font-body text-lg leading-8 text-paper/75">
                  Three rooms, one cliff. The Grotto looks west through holes
                  the sea might have made. The Hall runs the length of the
                  rock, a nave of stone and linen. You enter through the Face —
                  the wall that still looks like the mountain.
                </p>
              </div>
              <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-paper/15 pt-10">
                <div>
                  <dt className="font-label text-[11px] uppercase tracking-[0.28em] text-gold">
                    Seats
                  </dt>
                  <dd className="mt-2 font-display text-4xl italic">68</dd>
                </div>
                <div>
                  <dt className="font-label text-[11px] uppercase tracking-[0.28em] text-gold">
                    Kitchen
                  </dt>
                  <dd className="mt-2 font-display text-4xl italic">Until 23:30</dd>
                </div>
                <div>
                  <dt className="font-label text-[11px] uppercase tracking-[0.28em] text-gold">
                    Last glass
                  </dt>
                  <dd className="mt-2 font-display text-4xl italic">00:00</dd>
                </div>
                <div>
                  <dt className="font-label text-[11px] uppercase tracking-[0.28em] text-gold">
                    Closed
                  </dt>
                  <dd className="mt-2 font-display text-4xl italic">Never</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="bg-paper">
          <div className="flex items-end justify-between px-5 pb-6 pt-16 md:px-8 lg:px-12">
            <h3 className="font-display text-3xl italic md:text-4xl">
              The rooms
            </h3>
            <p className="font-label text-[12px] uppercase tracking-[0.28em] text-ink-3">
              Scroll the stone
            </p>
          </div>
          <div className="hide-scroll flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-16 md:gap-6 md:px-8 lg:px-12">
            {[
              {
                src: windowSea,
                name: "The Grotto",
                line: "West light. The cala at dusk.",
                n: "28 seats",
              },
              {
                src: hall,
                name: "The Hall",
                line: "A long nave of rock and linen.",
                n: "40 seats",
              },
              {
                src: facade,
                name: "The Face",
                line: "You will see the wall before the sign.",
                n: "Arrival",
              },
              {
                src: table,
                name: "A table",
                line: "Held for the evening. Not turned.",
                n: "Two to eight",
              },
            ].map((room) => (
              <figure
                key={room.name}
                className="w-[78vw] shrink-0 snap-start sm:w-[52vw] lg:w-[38vw]"
              >
                <div className="aspect-[4/5] overflow-hidden bg-stone">
                  <img
                    src={room.src}
                    alt={room.name}
                    className="img-cover transition duration-700 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-2xl italic leading-none">
                      {room.name}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-ink-2">
                      {room.line}
                    </p>
                  </div>
                  <p className="font-label text-[11px] uppercase tracking-[0.22em] text-ink-3">
                    {room.n}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="kitchen" className="scroll-mt-0 bg-paper-2">
          <div className="grid items-stretch lg:grid-cols-2">
            <div className="relative min-h-[60vh] lg:min-h-[92vh]">
              <img
                src={fire}
                alt="Whole fish over the wood fire"
                className="img-cover absolute inset-0"
              />
            </div>
            <div className="flex flex-col justify-center px-5 py-16 md:px-12 lg:px-16 lg:py-24">
              <p className="font-label text-[12px] uppercase tracking-[0.32em] text-rust">
                02 — The kitchen
              </p>
              <h2 className="mt-5 font-display text-5xl font-light leading-[0.95] md:text-6xl">
                Wood, salt,
                <br />
                <span className="italic">and whatever came in.</span>
              </h2>
              <p className="mt-8 max-w-md font-body text-lg leading-8 text-ink-2">
                Elisabet Servera runs a small line. There is a grill, a plancha,
                a pot for the suquet. No brigade to speak of. The rice is
                started when you sit down, which is why it takes the time it
                takes. Local bottles first — then the peninsula, then
                whoever is making something we want to drink.
              </p>
              <blockquote className="mt-10 max-w-md border-l border-ink/20 pl-5 font-display text-2xl italic leading-snug text-ink">
                “I would rather take a fish off the menu than cook one that
                waited.”
              </blockquote>
              <p className="mt-3 font-label text-[11px] uppercase tracking-[0.25em] text-ink-3">
                — E. Servera, kitchen
              </p>
            </div>
          </div>
        </section>

        <section
          id="menu"
          className="paper-grain relative scroll-mt-20 bg-paper px-5 py-20 md:px-8 md:py-28 lg:px-12"
        >
          <div className="relative z-[3] mx-auto max-w-[1200px]">
            <div className="border-b border-ink/15 pb-10">
              <p className="font-label text-[12px] uppercase tracking-[0.32em] text-ink-3">
                Full menu
              </p>
              <h2 className="mt-4 font-display text-6xl font-light md:text-8xl">
                {menuIntro.title}
              </h2>
              <p className="mt-8 max-w-4xl font-body text-lg leading-8 text-ink-2 md:text-xl md:leading-9">
                {menuIntro.text}
              </p>
              <p className="mt-5 font-body text-base italic text-ink-3">
                {menuIntro.note}
              </p>
            </div>

            <div className="mt-16 space-y-20">
              {menu.map((course) => (
                <div key={course.id} className="scroll-mt-24">
                  <div className="mb-8 border-b border-ink/15 pb-5">
                    <div className="flex items-baseline justify-between gap-5">
                      <div>
                        <p className="font-label text-[11px] uppercase tracking-[0.28em] text-ink-3">
                          {course.num}
                        </p>
                        <h3 className="mt-2 font-display text-4xl italic md:text-5xl">
                          {course.title}
                        </h3>
                      </div>
                      {course.availability && (
                        <span className="max-w-[180px] text-right font-body text-xs italic text-ink-3">
                          Please ask your server about availability
                        </span>
                      )}
                    </div>
                    <p className="mt-3 max-w-3xl font-body text-base italic leading-7 text-ink-3">
                      {course.note}
                    </p>
                    {"intro" in course && course.intro && (
                      <p className="mt-5 font-display text-xl italic">{course.intro}</p>
                    )}
                    {"subintro" in course && course.subintro && (
                      <p className="mt-2 font-body text-base font-medium">{course.subintro}</p>
                    )}
                    {"description" in course && course.description && (
                      <p className="mt-2 max-w-3xl text-sm leading-6 text-ink-2">
                        {course.description}
                      </p>
                    )}
                  </div>

                  {"groups" in course && course.groups ? (
                    <div className="space-y-12">
                      {course.groups.map((group) => (
                        <div key={group.title}>
                          <h4 className="font-display text-2xl italic">{group.title}</h4>
                          {group.subtitle && (
                            <p className="mt-1 font-body text-sm italic text-ink-3">
                              {group.subtitle}
                            </p>
                          )}
                          <div className="mt-3">
                            {group.items.map((item) => (
                              <div key={item.name} className="menu-row">
                                <p className="font-display text-lg leading-tight md:text-xl">
                                  {item.name}
                                </p>
                                <p className="whitespace-nowrap font-label text-[15px] tracking-[0.08em] text-ink-2">
                                  {item.price}
                                </p>
                              </div>
                            ))}
                          </div>
                          {group.allergens && (
                            <p className="mt-3 max-w-2xl font-label text-[10px] uppercase leading-5 tracking-[0.08em] text-ink-3">
                              Allergens: {group.allergens}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid gap-x-16 md:grid-cols-2">
                      {course.items.map((item) => (
                        <div key={item.name} className="py-6 border-b border-ink/10">
                          <div className="flex items-start justify-between gap-5">
                            <div>
                              <p className="font-display text-2xl leading-tight">
                                {item.name}
                              </p>
                              {item.subtitle && (
                                <p className="mt-1 font-display text-base italic text-ink-2">
                                  {item.subtitle}
                                </p>
                              )}
                            </div>
                            <p className="whitespace-nowrap font-label text-[15px] tracking-[0.08em] text-ink-2">
                              {item.price}
                            </p>
                          </div>
                          {item.desc && (
                            <p className="mt-3 text-sm leading-6 text-ink-2 md:text-[15px]">
                              {item.desc}
                            </p>
                          )}
                          {item.allergens && (
                            <p className="mt-3 font-label text-[10px] uppercase leading-5 tracking-[0.08em] text-ink-3">
                              Allergens: {item.allergens}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-20 border-t border-ink/15 pt-8">
              <p className="font-label text-[11px] uppercase tracking-[0.22em] text-ink-3">
                Prices in Pakistani Rupees · Please ask your server about current
                availability and allergens
              </p>
            </div>
          </div>
        </section>

        <section className="bg-ink py-14 text-paper md:py-20">
          <div className="px-5 md:px-8 lg:px-12">
            <div className="mb-8 flex items-end justify-between gap-6">
              <div>
                <p className="font-label text-[11px] uppercase tracking-[0.28em] text-paper/55">
                  From the kitchen
                </p>
                <h3 className="mt-2 font-display text-4xl italic md:text-5xl">
                  A few plates.
                </h3>
              </div>
              <p className="hidden max-w-xs text-right font-body text-sm italic text-paper/55 sm:block">
                The menu above stays in text. These photographs simply give the
                dishes a little room to speak.
              </p>
            </div>
          </div>
          <div className="hide-scroll flex snap-x gap-4 overflow-x-auto px-5 md:gap-6 md:px-8 lg:px-12">
            {dishGallery.map((dish, i) => (
              <figure
                key={dish.src}
                className="w-[78vw] max-w-[430px] shrink-0 snap-start sm:w-[42vw] lg:w-[25vw]"
              >
                <div className="aspect-[4/5] overflow-hidden bg-ink-2">
                  <img
                    src={dish.src}
                    alt={`${dish.label} ${i + 1}`}
                    className="img-cover transition duration-700 hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 font-label text-[10px] uppercase tracking-[0.22em] text-paper/55">
                  {dish.label} · {String(i + 1).padStart(2, "0")}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="paper-grain relative overflow-hidden bg-paper px-5 py-24 md:px-8 lg:px-12">
          <div className="relative z-[3] mx-auto max-w-[1400px]">
            <p className="font-label text-[12px] uppercase tracking-[0.32em] text-ink-3">
              04 — The table
            </p>
            <h2 className="mt-6 max-w-4xl font-display text-5xl font-light leading-[0.95] md:text-7xl">
              Write to us.
              <span className="italic"> We hold the room.</span>
            </h2>
            <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <p className="max-w-lg font-body text-lg leading-8 text-ink-2">
                Tables from two to eight. Larger parties take the upper room —
                twelve at a pinch. We do not take walk-ins on Friday or
                Saturday. A deposit is not asked. Showing up is.
              </p>
              <button
                type="button"
                onClick={openReserve}
                className="self-start border border-ink px-8 py-3 font-label text-[13px] uppercase tracking-[0.32em] transition hover:bg-ink hover:text-paper"
              >
                Ask for a table
              </button>
            </div>
          </div>
        </section>

        <section id="visit" className="scroll-mt-0 bg-ink text-paper">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[55vh] lg:min-h-[88vh]">
              <img
                src={cove}
                alt="The cove below the restaurant"
                className="img-cover absolute inset-0"
              />
              <p className="absolute bottom-6 left-6 font-label text-[12px] uppercase tracking-[0.28em] text-paper">
                The cala · below the house
              </p>
            </div>
            <div className="px-5 py-16 md:px-12 lg:px-16 lg:py-20">
              <p className="font-label text-[12px] uppercase tracking-[0.32em] text-gold">
                05 — Finding us
              </p>
              <h2 className="mt-5 font-display text-5xl font-light leading-[0.95] md:text-6xl">
                An evening
                <br />
                <span className="italic">by the ocean.</span>
              </h2>
              <p className="mt-8 max-w-md font-body text-lg leading-8 text-paper/75">
                Càla Restaurant, Coral Towers, Shop: 9,10, Emaar Oceanfront, D.H.A. Phase 8 Zone D, Karachi, Pakistan 75500
              </p>

              <div className="mt-12 border-t border-paper/15 pt-8">
                {hours.map((row) => (
                  <div
                    key={row.day}
                    className="flex items-baseline justify-between gap-4 border-b border-paper/10 py-3"
                  >
                    <span className="font-label text-[13px] uppercase tracking-[0.22em]">
                      {row.day}
                    </span>
                    <span
                      className={`font-display text-xl italic ${
                        row.time === "Closed" ? "text-paper/40" : ""
                      }`}
                    >
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="font-label text-[11px] uppercase tracking-[0.25em] text-gold">
                    Telephone
                  </p>
                  <a
                    href="tel:+923001302252"
                    className="link-line mt-2 inline-block font-display text-2xl italic"
                  >
                    +92 300 1302252
                  </a>
                </div>
                <div>
                  <p className="font-label text-[11px] uppercase tracking-[0.25em] text-gold">
                    Post
                  </p>
                  <a
                    href="mailto:table@caladeia.com"
                    className="link-line mt-2 inline-block font-display text-2xl italic"
                  >
                    table@caladeia.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        </>
        )}
      </main>

      <footer className="paper-grain relative bg-paper px-5 py-12 md:px-8 lg:px-12">
        <div className="relative z-[3] flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="flex items-end gap-4">
            <Mark className="h-14 w-12 text-stone" />
            <div>
              <p className="font-display text-3xl italic leading-none">Cala</p>
              <p className="mt-2 font-label text-[11px] uppercase tracking-[0.28em] text-ink-3">
                Karachi, Pakistan
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-8 font-label text-[12px] uppercase tracking-[0.25em] text-ink-2">
            <a
              href="https://www.instagram.com/cala.restaurant?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw=="
              className="link-line"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <button type="button" onClick={openReserve} className="link-line">
              Reservations
            </button>
            <a href="mailto:events@caladeia.com" className="link-line">
              Private room
            </a>
          </div>
          <p className="font-label text-[11px] uppercase tracking-[0.22em] text-ink-3">
            © {new Date().getFullYear()} CALA
          </p>
        </div>
      </footer>

    </div>
  );
}
