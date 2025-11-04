import React, { useMemo, useState, useEffect } from "react";

// Middle & High School MTB – Desert Theme (High-Contrast Accessibility Pass)
// Changes in this pass:
// - Stronger contrast on buttons, links, and headings (meets WCAG AA on common backgrounds)
// - Brighter sand background, darker body text, clearer cards
// - Hero overlay tuned for readability; larger button paddings and font weights

/******************** THEME ************************/ 
function ThemeStyles() {
  return (
    <style>{`
      :root {
        /* Desert palette */
        --canyon-900: #5a2616;  /* darker for stronger contrast */
        --canyon-800: #7a331f;
        --canyon-700: #9a4027;
        --canyon-600: #bf5a34;
        --canyon-500: #d86b3a;
        --saguaro-800: #244b31;
        --saguaro-700: #2f5e3b;
        --saguaro-600: #3a7246;
        --sand-25:  #fffdf8;
        --sand-50:  #fff9f0;
        --sand-100: #fff1e3;
        --sand-200: #fde2c7;
        --text-strong: #1f2937; /* slate-800 */
        --text-base:   #334155; /* slate-700 */
        --text-soft:   #475569; /* slate-600 */
        --card: #ffffff;
        --ring: rgba(154, 64, 39, 0.35); /* canyon-700 */
        --bg: linear-gradient(180deg, var(--sand-25) 0%, var(--sand-50) 55%, var(--sand-25) 100%);
        --bg-pattern: radial-gradient(60% 40% at 10% 10%, rgba(218,130,88,0.08) 0%, rgba(218,130,88,0) 60%),
                       radial-gradient(50% 40% at 90% 20%, rgba(154,64,39,0.06) 0%, rgba(154,64,39,0) 65%),
                       radial-gradient(60% 50% at 50% 100%, rgba(47,94,59,0.05) 0%, rgba(47,94,59,0) 60%);
      }
      body { color: var(--text-base); }
      h1, h2, h3, h4 { color: var(--canyon-800); }
      .btn-primary { background: var(--canyon-700); color: #fff; border: 1px solid var(--canyon-800); }
      .btn-primary:hover { background: var(--canyon-800); }
      .btn-ghost { background: var(--sand-50); color: var(--canyon-800); border: 1px solid rgba(154,64,39,.35); }
      .btn-ghost:hover { background: var(--sand-200); }
      .btn { padding: .6rem 1rem; font-weight: 700; border-radius: .75rem; box-shadow: 0 1px 0 rgba(0,0,0,.02); }
      .tag { background: var(--sand-100); color: var(--canyon-900); border: 1px solid rgba(154,64,39,.25); }
      .card { background: var(--card); border: 1px solid #eadfd6; box-shadow: 0 1px 2px rgba(0,0,0,.04); }
      .ring-theme:focus-visible { outline: none; box-shadow: 0 0 0 3px var(--ring); }
      .navlink { color: var(--canyon-800); font-weight: 600; }
      .navlink:hover { color: var(--canyon-900); }
      .group:hover .group-hover-accent { color: var(--canyon-800); }
      .muted { color: var(--text-soft); }
    `}</style>
  );
}

/******************** SHARED UI ************************/ 
function MountainSVG({ className }) {
  return (
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className={className} fill="currentColor" aria-hidden>
      <path d="M0 120 L200 60 L260 82 L360 40 L420 70 L520 22 L640 90 L720 60 L840 100 L920 50 L1200 120 V0 H0 Z" />
    </svg>
  );
}

function MountainDivider() {
  return (
    <div className="opacity-90" style={{ color: "var(--canyon-700)" }}>
      <MountainSVG className="w-full h-10" />
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="rounded-2xl card p-5">
      <h3 className="font-semibold text-[color:var(--canyon-800)]">{title}</h3>
      <div className="mt-2 text-sm">{children}</div>
    </div>
  );
}

/******************** HEADER & NAV ************************/ 
function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-semibold tracking-tight" style={{ color: "var(--text-strong)" }}>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: "var(--canyon-700)", color: "#fff" }}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden fill="currentColor"><path d="M9 17L14 9l8 12H3l6-9 2 3z" opacity=".9"/></svg>
          </span>
          <span className="text-lg">Middle & High School MTB</span>
        </a>
        <div className="hidden md:flex items-center gap-6 text-sm">
          {[["#checklist","Checklist"],["#race-day","Race Day"],["#long-ride","Long Ride"],["#nutrition","Nutrition"],["#setup","Bike Setup"],["#safety","Safety"],["#team","Teams/Map"],["#tips","Coach Tips"],["#links","ACA Links"]].map(([href,label]) => (
            <a key={href} className="navlink" href={href}>{label}</a>
          ))}
        </div>
        <a className="btn btn-primary ring-theme inline-flex items-center gap-2" href="#links">Get Connected</a>
      </div>
    </header>
  );
}

function Nav() {
  return (
    <nav className="md:hidden sticky top-16 z-30 border-b bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-2 grid grid-cols-3 gap-2 text-xs">
        {[
          { id: "checklist", label: "Checklist" },
          { id: "race-day", label: "Race Day" },
          { id: "long-ride", label: "Long Ride" },
          { id: "nutrition", label: "Nutrition" },
          { id: "setup", label: "Bike Setup" },
          { id: "safety", label: "Safety" },
          { id: "team", label: "Teams" },
          { id: "tips", label: "Tips" },
        ].map((item) => (
          <a key={item.id} href={`#${item.id}`} className="btn btn-ghost inline-flex items-center justify-center">{item.label}</a>
        ))}
      </div>
    </nav>
  );
}

/******************** HERO ************************/ 
const EMBEDDED_HERO_IMAGES = [
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAA...",
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAA...",
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAA...",
];

function Hero() {
  const [imgUrl, setImgUrl] = useState("");
  const [overlay, setOverlay] = useState(0.5); // darker overlay for better text readability
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("mtb_hero_img") || "";
    const ov = parseFloat(localStorage.getItem("mtb_hero_overlay") || "0.5");
    const idx = parseInt(localStorage.getItem("mtb_hero_index") || "0", 10);
    setImgUrl(saved);
    setOverlay(isNaN(ov) ? 0.5 : Math.min(0.85, Math.max(0.25, ov)));
    setIndex(isNaN(idx) ? 0 : Math.max(0, Math.min(EMBEDDED_HERO_IMAGES.length - 1, idx)));
  }, []);

  const activeImage = imgUrl || EMBEDDED_HERO_IMAGES[index];

  const style = activeImage
    ? {
        backgroundImage: `linear-gradient(180deg, rgba(0,0,0,${overlay}) 0%, rgba(0,0,0,${overlay + 0.15}) 55%, rgba(0,0,0,${overlay + 0.25}) 100%), url(${activeImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : { background: "linear-gradient(180deg, #fdebd1 0%, #f8d6a3 40%, #bf5a34 100%)" };

  return (
    <section id="home" className="rounded-3xl text-white p-0 shadow-lg overflow-hidden">
      <div className="relative">
        <div className="h-56 md:h-80" style={style} />
        <div className="absolute inset-x-0 bottom-0" style={{ color: "var(--canyon-900)", opacity: 0.6 }}>
          <MountainSVG className="h-16 md:h-24 w-full" />
        </div>
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight" style={{ textShadow: "0 2px 6px rgba(0,0,0,.6)" }}>Ride ready. Race confident. Have fun.</h1>
          <p className="mt-3 md:text-lg max-w-3xl" style={{ color: "#f8fafc", textShadow: "0 2px 6px rgba(0,0,0,.6)" }}>Student‑friendly prep for middle & high school MTB—checklists, timelines, and tools that actually help on race day and long rides.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#checklist" className="btn btn-ghost ring-theme">Pre‑Ride Checklist</a>
            <a href="#race-day" className="btn btn-primary ring-theme">Race‑Day Plan</a>
            <a href="#links" className="btn btn-ghost ring-theme">Arizona Cycling Links</a>
          </div>
        </div>
      </div>
      <HeroCustomizer
        current={imgUrl}
        overlay={overlay}
        index={index}
        count={EMBEDDED_HERO_IMAGES.length}
        onSave={(url, ov, idx) => {
          localStorage.setItem("mtb_hero_img", url);
          localStorage.setItem("mtb_hero_overlay", String(ov));
          localStorage.setItem("mtb_hero_index", String(idx));
          setImgUrl(url);
          setOverlay(ov);
          setIndex(idx);
        }}
      />
    </section>
  );
}

function HeroCustomizer({ current, overlay, index, count, onSave }) {
  const [url, setUrl] = useState(current || "");
  const [ov, setOv] = useState(overlay);
  const [idx, setIdx] = useState(index);
  return (
    <details className="mt-3 rounded-2xl card p-4">
      <summary className="font-semibold cursor-pointer list-none">Customize banner image</summary>
      <div className="mt-3 grid gap-3 text-sm">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button className="btn btn-ghost" onClick={() => { setUrl(""); setIdx(0); }}>Embedded #1</button>
          <button className="btn btn-ghost" onClick={() => { setUrl(""); setIdx(1); }}>Embedded #2</button>
          <button className="btn btn-ghost" onClick={() => { setUrl(""); setIdx(2); }}>Embedded #3</button>
        </div>
        <label className="grid gap-1">
          <span>Or paste your own image URL</span>
          <input className="rounded-lg border px-3 py-2" placeholder="Paste a direct image URL (JPG/PNG)" value={url} onChange={(e) => setUrl(e.target.value)} />
        </label>
        <label className="grid gap-1">
          <span>Overlay darkness ({Math.round(ov*100)}%)</span>
          <input type="range" min={0.25} max={0.85} step={0.05} value={ov} onChange={(e) => setOv(parseFloat(e.target.value))} />
        </label>
        <div className="flex gap-2">
          <button className="btn btn-ghost" onClick={() => onSave(url, ov, idx)}>Save banner</button>
          <button className="btn btn-ghost" onClick={() => { setUrl(""); setOv(0.5); setIdx(0); onSave("", 0.5, 0); }}>Reset</button>
        </div>
        <p className="text-xs muted">Embedded photos require no hosting. You can still paste a custom URL anytime.</p>
      </div>
    </details>
  );
}

/******************** CONTENT SECTIONS ************************/ 
function QuickLinksSection() {
  const links = [
    { title: "Arizona Cycling Association – Home", href: "https://arizonacycling.org/", desc: "Official site for the Arizona Cycling Association (ACA)." },
    { title: "ACA – Races & Results", href: "https://arizonacycling.org/races-results/", desc: "Race calendar, results, and student‑athlete guides." },
    { title: "ACA – Find a Team", href: "https://arizonacycling.org/find-a-team/", desc: "Locate school and composite teams across Arizona." },
    { title: "ACA – Training & Education", href: "https://arizonacycling.org/training-education/", desc: "Coach licensing program and education resources." },
    { title: "ACA – Contact", href: "https://arizonacycling.org/contact-us/", desc: "Questions about teams, races, or volunteering? Reach out here." },
  ];

  return (
    <section id="links" aria-labelledby="links-title" className="scroll-mt-28">
      <h2 id="links-title" className="text-2xl font-bold tracking-tight">Arizona Cycling Association Links</h2>
      <p className="mt-2 muted">Official resources for riders, coaches, and families across Arizona.</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l) => (
          <li key={l.href} className="group rounded-2xl card p-4 hover:shadow-md">
            <a className="block" href={l.href} target="_blank" rel="noreferrer noopener">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold group-hover-accent">{l.title}</h3>
                <span aria-hidden className="text-sm">↗</span>
              </div>
              <p className="mt-1 text-sm muted">{l.desc}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PrepChecklist() {
  const items = [
    { id: "bike", label: "Bike inspected (brakes, shifting, wheels true, no loose bolts)" },
    { id: "helmet", label: "Helmet (fits snug, no cracks) + glasses + gloves" },
    { id: "kit", label: "Kit & layers (jersey, bib/shorts, socks, warm layer, rain shell)" },
    { id: "tools", label: "Repair kit (spare tube or plugs, levers, multitool, mini‑pump/CO2)" },
    { id: "nutrition", label: "Nutrition (carbs per hour) + electrolytes" },
    { id: "hydration", label: "Hydration (water bottles or bladder filled)" },
    { id: "shoes", label: "Shoes + charged lights (if needed) + charged shifting (if electronic)" },
    { id: "sunscreen", label: "Sunscreen & chamois cream (optional)" },
    { id: "number", label: "Race plate/number, timing chip, safety pins/zip ties (race only)" },
    { id: "waiver", label: "Waivers, ID, cash/card, team tent location (race only)" },
  ];
  const [checked, setChecked] = useState(() => new Set());
  const [printing, setPrinting] = useState(false);

  const handlePrint = () => { setPrinting(true); setTimeout(() => { window.print(); setTimeout(() => setPrinting(false), 500); }, 50); };

  return (
    <section id="checklist" aria-labelledby="checklist-title" className="scroll-mt-28">
      <div className="flex items-center justify-between gap-4">
        <h2 id="checklist-title" className="text-2xl font-bold tracking-tight">Pre‑Ride / Pre‑Race Checklist</h2>
        <div className="flex items-center gap-2">
          <button onClick={() => setChecked(new Set())} className="btn btn-ghost ring-theme text-sm">Clear</button>
          <button onClick={handlePrint} className="btn btn-ghost ring-theme text-sm">Print 1‑Page</button>
        </div>
      </div>
      <p className="mt-2 muted">Tap to check items off as you pack or set up your bike.</p>

      <ul className={`mt-4 grid gap-2 ${printing ? "hidden print:hidden" : ""}`}>
        {items.map((item) => (
          <li key={item.id} className="flex items-start gap-3 rounded-xl card p-3">
            <label className="flex items-start gap-3 cursor-pointer w-full">
              <input type="checkbox" className="mt-1 h-5 w-5" checked={checked.has(item.id)} onChange={(e) => { const next = new Set(checked); if (e.target.checked) next.add(item.id); else next.delete(item.id); setChecked(next); }} />
              <span className="text-sm md:text-base leading-snug select-none text-[color:var(--text-strong)]">{item.label}</span>
            </label>
          </li>
        ))}
      </ul>

      <div className={`print:block ${printing ? "block" : "hidden"}`}>
        <ChecklistPrint items={items} />
      </div>
      <p className="mt-3 text-xs screen-only muted">Pro tip: stage your helmet, shoes, and bottles by the door so nothing gets left behind.</p>
    </section>
  );
}

function ChecklistPrint({ items }) {
  return (
    <div className="rounded-2xl card p-6">
      <h3 className="text-xl font-bold tracking-tight">Pre‑Ride / Pre‑Race Checklist</h3>
      <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
        {items.map((it) => (
          <div key={it.id} className="flex items-start gap-2">
            <span className="inline-block h-4 w-4 border rounded-sm shrink-0 mt-0.5" aria-hidden></span>
            <span>{it.label}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 text-xs muted">Date: ________  Rider: __________________  Team: __________________</div>
    </div>
  );
}

function RaceDayPlan() {
  const timeline = [
    { t: "24–48 hrs", tip: "Confirm start time & travel; prep bike; charge electronics; pack bag." },
    { t: "Morning", tip: "Eat a familiar breakfast 2–3 hours before start; sip fluids." },
    { t: "Arrive +90m", tip: "Pick up plate; pre‑ride course sections if allowed; pin plate; bathroom." },
    { t: "+45m", tip: "Dynamic warm‑up + easy spin; short openers (2–3 x 30–60s)." },
    { t: "+15m", tip: "Final bottle / gel; line up to stage; stay relaxed and positive." },
    { t: "Race", tip: "Start smooth, find rhythm, fuel every ~20–30 min; ride your lines, be kind." },
    { t: "Finish", tip: "Cool‑down spin; snacks; high‑five teammates; check results & course etiquette." },
  ];
  return (
    <section id="race-day" aria-labelledby="race-day-title" className="scroll-mt-28">
      <h2 id="race-day-title" className="text-2xl font-bold tracking-tight">Race‑Day Timeline</h2>
      <div className="mt-4 grid gap-3">
        {timeline.map((row) => (
          <div key={row.t} className="rounded-2xl card p-4">
            <div className="font-semibold text-[color:var(--canyon-800)]">{row.t}</div>
            <div className="text-sm muted">{row.tip}</div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs muted">Pack two safety pins or a couple of zip ties for your plate—just in case.</p>
    </section>
  );
}

function LongRidePrep() {
  return (
    <section id="long-ride" aria-labelledby="long-ride-title" className="scroll-mt-28">
      <h2 id="long-ride-title" className="text-2xl font-bold tracking-tight">Going on a Long Ride</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl card p-4">
          <h3 className="font-semibold text-[color:var(--canyon-800)]">Plan</h3>
          <ul className="mt-2 list-disc pl-5 text-sm muted space-y-1">
            <li>Pick a route with water access or carry enough (see calculator).</li>
            <li>Tell a parent/guardian your route and expected return time.</li>
            <li>Download offline maps if service is spotty; keep phone charged.</li>
            <li>Check weather, trail closures, and heat advisories.</li>
          </ul>
        </div>
        <div className="rounded-2xl card p-4">
          <h3 className="font-semibold text-[color:var(--canyon-800)]">Pack</h3>
          <ul className="mt-2 list-disc pl-5 text-sm muted space-y-1">
            <li>2 tubes or plugs + patch kit, multitool, chain link, pump/CO2.</li>
            <li>Snacks with carbs + electrolytes; small first‑aid kit; sunscreen.</li>
            <li>ID/emergency contact, a little cash, and a lightweight layer.</li>
            <li>Lights if there’s any chance you’ll be out near dusk/dark.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function NutritionHydration() {
  return (
    <section id="nutrition" aria-labelledby="nutrition-title" className="scroll-mt-28">
      <h2 id="nutrition-title" className="text-2xl font-bold tracking-tight">Nutrition & Hydration (Arizona‑Aware)</h2>
      <p className="mt-2 muted">Every athlete is different—practice your plan during training, not on race day.</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <HydrationEstimatorAZ />
        <FuelEstimator />
      </div>
      <p className="mt-3 text-xs muted">General starting points; adjust for heat, intensity, and personal tolerance.</p>
    </section>
  );
}

function HydrationEstimatorAZ() {
  const [hours, setHours] = useState(1.5);
  const [preset, setPreset] = useState("moderate-morning");
  const presetInfo = {
    "cool-morning": { label: "Cool Morning (AZ fall/winter)", factor: 1.0 },
    "moderate-morning": { label: "Moderate Morning", factor: 1.1 },
    "hot-midday": { label: "Hot Midday (spring/summer)", factor: 1.3 },
    "veryhot-midday": { label: "Very Hot Midday (AZ summer)", factor: 1.5 },
  };
  const ounces = useMemo(() => { const base = 16 * Math.max(0, hours); const factor = presetInfo[preset]?.factor ?? 1.1; return Math.round(base * factor); }, [hours, preset]);

  return (
    <div className="rounded-2xl card p-4">
      <h3 className="font-semibold text-[color:var(--canyon-800)]">Hydration Estimator (AZ Heat Presets)</h3>
      <div className="mt-3 grid gap-3 text-sm">
        <label className="grid gap-1">
          <span>Ride duration (hours)</span>
          <input type="number" min={0} step={0.5} value={hours} onChange={(e) => setHours(parseFloat(e.target.value || "0"))} className="w-44 rounded-lg border px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span>Preset</span>
          <select className="w-60 rounded-lg border px-3 py-2" value={preset} onChange={(e) => setPreset(e.target.value)}>
            {Object.entries(presetInfo).map(([key, v]) => (<option key={key} value={key}>{v.label}</option>))}
          </select>
        </label>
        <div className="rounded-lg tag p-3">
          Aim for <span className="font-semibold">{ounces} oz</span> total water/electrolyte over this ride.
          <div className="text-xs mt-1 muted">Tip: 1 standard bottle ≈ 21–24 oz.</div>
        </div>
      </div>
    </div>
  );
}

function FuelEstimator() {
  const [hours, setHours] = useState(1.5);
  const [intensity, setIntensity] = useState("moderate");
  const gramsPerHour = intensity === "easy" ? 30 : intensity === "moderate" ? 45 : 60;
  const grams = useMemo(() => Math.round(gramsPerHour * Math.max(0, hours)), [gramsPerHour, hours]);

  return (
    <div className="rounded-2xl card p-4">
      <h3 className="font-semibold text-[color:var(--canyon-800)]">Fuel (Carbs) Estimator</h3>
      <div className="mt-3 grid gap-3 text-sm">
        <label className="grid gap-1">
          <span>Ride duration (hours)</span>
          <input type="number" min={0} step={0.5} value={hours} onChange={(e) => setHours(parseFloat(e.target.value || "0"))} className="w-44 rounded-lg border px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span>Intensity</span>
          <select className="w-44 rounded-lg border px-3 py-2" value={intensity} onChange={(e) => setIntensity(e.target.value)}>
            <option value="easy">Easy</option>
            <option value="moderate">Moderate</option>
            <option value="hard">Hard</option>
          </select>
        </label>
        <div className="rounded-lg tag p-3">
          Pack about <span className="font-semibold">{grams} g</span> of carbs for this ride.
          <div className="text-xs mt-1 muted">Examples: 1 gel ≈ 20–25 g, 1 chewy bar ≈ 30–40 g, 1 bottle mix ≈ 20–60 g.</div>
        </div>
      </div>
    </div>
  );
}

function BikeSetup() {
  return (
    <section id="setup" aria-labelledby="setup-title" className="scroll-mt-28">
      <h2 id="setup-title" className="text-2xl font-bold tracking-tight">Bike Setup Basics</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <Card title="Tire Pressure"><p>Start around 22–28 PSI (tubes) or 18–25 PSI (tubeless) for most XC riders. Adjust for rider weight, terrain, and rim/tire specs. Avoid rim strikes but keep good grip.</p></Card>
        <Card title="Suspension"><p>Set sag per manufacturer (often 20–25% front, 25–30% rear). Rebound: start in the middle, then fine‑tune so the bike feels planted without pogoing.</p></Card>
        <Card title="Controls"><p>Levers angled for neutral wrists, one‑finger braking, bar‑end visibility clear. Shifter/dropper reachable without moving hands. Torque bolts to spec.</p></Card>
      </div>
    </section>
  );
}

function SafetyEtiquette() {
  return (
    <section id="safety" aria-labelledby="safety-title" className="scroll-mt-28">
      <h2 id="safety-title" className="text-2xl font-bold tracking-tight">Trail Safety & Etiquette</h2>
      <ul className="mt-4 grid gap-2 text-sm muted">
        <li className="rounded-2xl card p-3"><strong>Yield & communicate:</strong> Announce passes kindly; yield to uphill riders and pedestrians; slow for horses.</li>
        <li className="rounded-2xl card p-3"><strong>Leave no trace:</strong> Stay on trail, pack out trash, avoid skidding and cutting corners.</li>
        <li className="rounded-2xl card p-3"><strong>Buddy system:</strong> Ride with teammates, share locations, and carry ID/emergency contact.</li>
        <li className="rounded-2xl card p-3"><strong>Heat smart:</strong> In Arizona heat, start early, pre‑hydrate, and watch for signs of heat stress.</li>
      </ul>
    </section>
  );
}

/******************** MAP & TIPS ************************/ 
function TeamFinder() {
  const [embedURL, setEmbedURL] = useState("");
  useEffect(() => { setEmbedURL(localStorage.getItem("mtb_team_map_url") || ""); }, []);
  const saveURL = () => { localStorage.setItem("mtb_team_map_url", embedURL); alert("Saved! This map will load next time too."); };
  const defaultURL = "https://arizonacycling.org/find-a-team/";
  return (
    <section id="team" aria-labelledby="team-title" className="scroll-mt-28">
      <h2 id="team-title" className="text-2xl font-bold tracking-tight">Teams & Map</h2>
      <p className="mt-2 muted">Use the map or the ACA team finder to locate middle & high school or composite teams near you.</p>
      <div className="mt-4 grid gap-4">
        <div className="rounded-2xl card p-3 md:p-4">
          <div className="aspect-video w-full overflow-hidden rounded-xl border">
            <iframe title="Teams Map" src={embedURL || defaultURL} className="h-full w-full" loading="lazy" />
          </div>
          <div className="mt-3 flex flex-col sm:flex-row gap-2 text-sm">
            <input className="w-full sm:w-auto flex-1 rounded-lg border px-3 py-2" placeholder="Paste a map embed URL (optional)" value={embedURL} onChange={(e) => setEmbedURL(e.target.value)} />
            <button onClick={saveURL} className="btn btn-ghost">Save Map</button>
            <a href="https://arizonacycling.org/find-a-team/" target="_blank" rel="noreferrer noopener" className="btn btn-ghost">Open ACA Finder ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function TipEditor({ onAdd }) {
  const [text, setText] = useState("");
  return (
    <div className="mt-4 rounded-2xl card p-4">
      <div className="text-sm font-semibold text-[color:var(--canyon-800)]">Add a Tip</div>
      <textarea className="mt-2 w-full rounded-lg border p-2 text-sm min-h-[90px]" placeholder="Example: Race #2 staging is at the north lot. Bring extra bottles—forecast 95°F." value={text} onChange={(e) => setText(e.target.value)} />
      <div className="mt-2 flex justify-end">
        <button onClick={() => { const v = text.trim(); if (!v) return; onAdd(v); setText(""); }} className="btn btn-ghost text-sm">Post Tip</button>
      </div>
    </div>
  );
}

function CoachTips() {
  const KEY = "mtb_coach_key";
  const [tips, setTips] = useState(() => { try { return JSON.parse(localStorage.getItem("mtb_tips") || "[]"); } catch { return []; } });
  const [coachMode, setCoachMode] = useState(false);
  const [enteredKey, setEnteredKey] = useState("");
  useEffect(() => { if (localStorage.getItem(KEY)) setCoachMode(true); }, []);
  const tryEnable = () => { if (enteredKey.trim().length >= 4) { localStorage.setItem(KEY, enteredKey.trim()); setCoachMode(true); setEnteredKey(""); } else { alert("Enter a passphrase with at least 4 characters."); } };
  const addTip = (text) => { const next = [{ id: Date.now(), text, ts: new Date().toISOString() }, ...tips]; setTips(next); localStorage.setItem("mtb_tips", JSON.stringify(next)); };
  const deleteTip = (id) => { const next = tips.filter((t) => t.id !== id); setTips(next); localStorage.setItem("mtb_tips", JSON.stringify(next)); };

  return (
    <section id="tips" aria-labelledby="tips-title" className="scroll-mt-28">
      <h2 id="tips-title" className="text-2xl font-bold tracking-tight">Coach / Admin Tips</h2>
      <p className="mt-2 muted">Quick reminders for your team: race‑week checklists, venue notes, carpool info, or training cues. Stored in your browser.</p>

      {!coachMode ? (
        <div className="mt-4 rounded-2xl card p-4">
          <div className="text-sm">To add or remove tips, enter a passphrase to enable coach mode (saved only on this device).</div>
          <div className="mt-3 flex gap-2">
            <input className="rounded-lg border px-3 py-2 text-sm" value={enteredKey} onChange={(e) => setEnteredKey(e.target.value)} placeholder="Set a coach passphrase" />
            <button onClick={tryEnable} className="btn btn-ghost text-sm">Enable Coach Mode</button>
          </div>
        </div>
      ) : (
        <TipEditor onAdd={addTip} />
      )}

      <div className="mt-4 grid gap-3">
        {tips.length === 0 && <div className="text-sm muted">No tips yet. Coaches can add some above.</div>}
        {tips.map((t) => (
          <div key={t.id} className="rounded-2xl card p-4 flex items-start justify-between gap-3">
            <div>
              <div className="text-sm whitespace-pre-wrap text-[color:var(--text-strong)]">{t.text}</div>
              <div className="mt-1 text-xs muted">{new Date(t.ts).toLocaleString()}</div>
            </div>
            {coachMode && (
              <button onClick={() => deleteTip(t.id)} title="Delete tip" className="btn btn-ghost text-xs">Delete</button>
            )}
          </div>
        ))}
      </div>
      {coachMode && (
        <div className="mt-3 text-xs muted">Coach mode is enabled on this device. To disable, clear site data or remove the key in localStorage.</div>
      )}
    </section>
  );
}

/******************** FOOTER & PRINT ************************/ 
function FooterCTA() {
  return (
    <section className="rounded-3xl text-white p-6 md:p-8" style={{ background: "linear-gradient(135deg, var(--canyon-700), var(--canyon-500))" }}>
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold">Ready to join or volunteer?</h3>
          <p className="text-white/95">Connect with the Arizona Cycling Association to find a team, learn about races, or help at events.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="https://arizonacycling.org/find-a-team/" target="_blank" rel="noreferrer noopener" className="btn btn-ghost ring-theme">Find a Team ↗</a>
          <a href="https://arizonacycling.org/contact-us/" target="_blank" rel="noreferrer noopener" className="btn btn-ghost ring-theme">Contact ACA ↗</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-16 border-t bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 text-sm flex flex-col md:flex-row items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} Middle & High School MTB. Educational resource for youth riders in Arizona.</p>
        <p className="muted">Not affiliated with the Arizona Cycling Association. Links provided for convenience.</p>
      </div>
    </footer>
  );
}

function PrintStyles() {
  return (
    <style>{`
      @media print {
        header, nav, .screen-only, #race-day, #long-ride, #nutrition, #setup, #safety, #team, #tips, #links, footer { display: none !important; }
        body { background: white !important; color: #000; }
        main { padding: 0 !important; }
      }
    `}</style>
  );
}

/******************** APP COMPOSITION ************************/ 
function App() {
  return (
    <main className="min-h-screen" style={{ background: "var(--bg)", backgroundImage: "var(--bg-pattern)" }}>
      <ThemeStyles />
      <Header />
      <Nav />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16 py-12">
        <Hero />
        <MountainDivider />
        <QuickLinksSection />
        <PrepChecklist />
        <RaceDayPlan />
        <LongRidePrep />
        <NutritionHydration />
        <BikeSetup />
        <SafetyEtiquette />
        <TeamFinder />
        <CoachTips />
        <FooterCTA />
      </div>
      <Footer />
      <PrintStyles />
    </main>
  );
}

export default App;
