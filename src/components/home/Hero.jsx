import { lazy, Suspense, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Layers, Box, Palette, RotateCw, Undo2, X, Play, Pause } from "lucide-react";
import { Link } from "react-router-dom";
import { COMPONENTS, COMPONENT_ORDER } from "../three/sneakerParts";

const SneakerLab = lazy(() => import("../three/SneakerLab"));

const COLORWAYS = [
  { label: "Midnight", hex: "#24344e" },
  { label: "Bone", hex: "#e3d9c8" },
  { label: "Terracotta", hex: "#a9543e" },
  { label: "Cobalt", hex: "#315fa5" },
];

const VIEWS = [
  ["angle", "3D"],
  ["front", "Front"],
  ["side", "Side"],
  ["top", "Top"],
  ["bottom", "Sole"],
];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1];

  const [spread, setSpread] = useState(0); // 0..1 exploded amount
  const [autoPlay, setAutoPlay] = useState(true); // default: parts separate & rejoin on a loop
  const [view, setView] = useState("angle");
  const [autoRotate, setAutoRotate] = useState(false);
  const [tint, setTint] = useState(COLORWAYS[2].hex);
  const [materialsMode, setMaterialsMode] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);

  const active = selected || hovered;
  const info = active ? COMPONENTS[active] : null;

  const reset = () => {
    setSpread(0);
    setAutoPlay(true); // resume the automatic separate-and-rejoin loop
    setView("angle");
    setAutoRotate(false);
    setMaterialsMode(false);
    setSelected(null);
    setHovered(null);
  };

  const CTRLS = [
    { key: "auto", label: "Auto play", Icon: autoPlay ? Pause : Play, active: autoPlay, on: () => setAutoPlay((a) => !a) },
    { key: "explore", label: "Explore shoe", Icon: Box, on: () => { setAutoPlay(false); setSpread(0.5); setView("side"); } },
    { key: "explode", label: "Exploded view", Icon: Layers, active: !autoPlay && spread > 0.5, on: () => { setAutoPlay(false); setSpread((s) => (s > 0.5 ? 0 : 1)); } },
    { key: "materials", label: "Materials", Icon: Palette, active: materialsMode, on: () => { setAutoPlay(false); setMaterialsMode((m) => !m); setSpread((s) => (s < 0.5 ? 1 : s)); } },
    { key: "rotate", label: "Rotate 360°", Icon: RotateCw, active: autoRotate, on: () => setAutoRotate((a) => !a) },
    { key: "reset", label: "Reset view", Icon: Undo2, on: reset },
  ];

  return (
    <section className="relative min-h-[calc(100svh-var(--header-h))] overflow-hidden bg-[#10141f] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_46%,rgba(217,119,69,0.14),transparent_38%)]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[34rem] w-[34rem] rounded-full bg-[#314363]/20 blur-[100px]" />

      <div className="container-x relative grid min-h-[calc(100svh-var(--header-h))] grid-cols-1 items-center gap-5 py-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-0 lg:py-10">
        {/* -------- Left: copy (heading-first on mobile) -------- */}
        <div className="order-1 relative z-10">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/70 backdrop-blur"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-terra" />
            A new dimension of footwear
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease }}
            className="display-xl max-w-2xl !text-white"
          >
            STEP INTO
            <br />
            <span className="hero-sheen">THE FUTURE.</span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease }}
            className="lead mt-6 max-w-md !text-white/65"
          >
            Where innovation meets iconic sneaker design. Open it up, inspect every layer, find the pair that moves with you.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.44, ease }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Link to="/men" className="btn btn-accent max-sm:w-full max-sm:justify-center">
              Explore collection <ArrowRight size={16} />
            </Link>
            <Link to="/our-story" className="btn btn-ghost !border-white/30 !text-white max-sm:w-full max-sm:justify-center">
              Our story
            </Link>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.56, ease }}
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-7"
          >
            {[["2M+", "Pairs shipped"], ["10", "World-class brands"], ["4.9★", "Average rating"]].map(([value, label], i) => (
              <div key={label} className="flex items-center gap-5 sm:gap-7">
                {i > 0 && <span className="h-8 w-px bg-white/15" />}
                <div>
                  <p className="font-heading text-lg font-extrabold leading-none text-white sm:text-xl">{value}</p>
                  <p className="mt-1 whitespace-nowrap text-[0.68rem] uppercase tracking-[0.14em] text-white/45 sm:text-[0.7rem]">{label}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Color selector */}
          <div className="mt-8 flex items-center gap-3">
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/45">Color</span>
            <div className="flex items-center gap-2.5">
              {COLORWAYS.map((c) => (
                <button
                  key={c.label}
                  type="button"
                  aria-label={`Set upper color to ${c.label}`}
                  aria-pressed={tint === c.hex}
                  title={c.label}
                  onClick={() => setTint(c.hex)}
                  className={`grid h-7 w-7 place-items-center rounded-full border transition-transform hover:scale-110 ${
                    tint === c.hex ? "border-white ring-2 ring-white/30 ring-offset-2 ring-offset-[#10141f]" : "border-white/30"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* -------- Right: interactive 3D on desktop · simple static image on smaller screens -------- */}
        <div className="relative order-2 h-[clamp(300px,58vw,440px)] w-full sm:h-[500px] lg:h-[660px]">
          {/* Simple hero (mobile + tablet) */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b0e16] via-[#121a2b] to-[#1b2740] lg:hidden">
            <img
              src="/hero-static.png"
              alt="Stepora sneakers"
              loading="eager"
              onError={(e) => { e.currentTarget.src = "/products/p6.png"; }}
              className="h-full w-full object-contain p-6 drop-shadow-2xl sm:p-10"
            />
            <div className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white/80 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-terra shadow-[0_0_12px_rgba(217,119,69,0.9)]" />
              The Stepora edit
            </div>
          </div>

          {/* Interactive 3D lab (desktop only) */}
          <div className="absolute inset-0 hidden lg:block">
          <Suspense
            fallback={
              <div className="absolute inset-0 grid place-items-center">
                <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/15 border-t-terra" />
              </div>
            }
          >
            <SneakerLab
              spread={spread}
              autoPlay={autoPlay}
              tint={tint}
              view={view}
              autoRotate={autoRotate}
              hovered={hovered}
              selected={selected}
              onHover={setHovered}
              onSelect={(k) => { setAutoPlay(false); setSelected(k); if (!materialsMode) setMaterialsMode(true); }}
              reduceMotion={reduceMotion}
            />
          </Suspense>

          {/* badge */}
          <div className="pointer-events-none absolute right-2 top-2 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white/80 backdrop-blur sm:right-4 sm:top-4">
            <span className="h-1.5 w-1.5 rounded-full bg-terra shadow-[0_0_12px_rgba(217,119,69,0.9)]" />
            The Stepora edit
          </div>

          {/* camera view chips */}
          <div className="absolute left-4 top-4 hidden flex-wrap gap-1.5 lg:flex">
            {VIEWS.map(([key, label]) => (
              <button
                key={key}
                onClick={() => setView(key)}
                className={`rounded-full border px-2.5 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.1em] backdrop-blur transition-colors sm:px-3 ${
                  view === key ? "border-terra bg-terra/20 text-white" : "border-white/15 bg-white/[0.06] text-white/60 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* unified control dock */}
          <div className="absolute bottom-3 left-1/2 hidden w-[min(94%,34rem)] -translate-x-1/2 rounded-2xl border border-white/10 bg-[#0d111b]/80 p-2.5 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:bottom-5 sm:p-3 lg:block">
            {/* exploded slider row */}
            <div className="flex items-center gap-3 px-1.5 pb-2.5">
              <span className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-white/45">Exploded</span>
              <input
                type="range"
                min="0"
                max="100"
                value={Math.round(spread * 100)}
                onChange={(e) => { setAutoPlay(false); setSpread(Number(e.target.value) / 100); }}
                aria-label="Exploded view amount"
                className="stepora-range h-1.5 flex-1 cursor-pointer appearance-none rounded-full"
                style={{ background: `linear-gradient(to right, #d97745 ${Math.round(spread * 100)}%, rgba(255,255,255,0.14) ${Math.round(spread * 100)}%)` }}
              />
              <span className="w-9 text-right text-[0.6rem] font-semibold tabular-nums text-white/55">{Math.round(spread * 100)}%</span>
            </div>

            {/* divider */}
            <div className="h-px w-full bg-white/8" />

            {/* control buttons row */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2.5">
              {CTRLS.map(({ key, label, Icon, active: on, on: handler }) => (
                <button
                  key={key}
                  onClick={handler}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] transition-colors ${
                    on ? "border-terra bg-terra text-white shadow-[0_0_16px_-2px_rgba(217,119,69,0.7)]" : "border-white/12 bg-white/[0.05] text-white/65 hover:border-white/35 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={13} /> <span className="hidden sm:inline">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* material legend (materials mode) */}
          <AnimatePresence>
            {materialsMode && (
              <motion.div
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                className="absolute right-2 top-16 hidden w-40 flex-col gap-1 rounded-2xl border border-white/10 bg-[#10141f]/70 p-2 backdrop-blur lg:flex"
              >
                <p className="px-2 py-1 text-[0.56rem] font-bold uppercase tracking-[0.14em] text-white/40">Components</p>
                {COMPONENT_ORDER.map((k) => (
                  <button
                    key={k}
                    onMouseEnter={() => setHovered(k)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => setSelected(k)}
                    className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[0.72rem] font-medium transition-colors ${
                      selected === k ? "bg-white/15 text-white" : "text-white/60 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: COMPONENTS[k].accent }} />
                    {COMPONENTS[k].label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* material info card */}
          <AnimatePresence>
            {info && (
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 14 }}
                transition={{ duration: 0.25 }}
                className="absolute bottom-24 left-2 w-[min(90%,19rem)] rounded-2xl border border-white/12 bg-[#10141f]/80 p-4 backdrop-blur-xl sm:bottom-auto sm:left-4 sm:top-24"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: info.accent }} />
                    <p className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-white/50">Component</p>
                  </div>
                  {selected && (
                    <button onClick={() => setSelected(null)} aria-label="Close" className="text-white/40 hover:text-white">
                      <X size={14} />
                    </button>
                  )}
                </div>
                <h3 className="mt-1.5 font-heading text-lg font-extrabold text-white">{info.label}</h3>
                <p className="mt-1 text-sm font-semibold text-terra">{info.material}</p>
                <ul className="mt-3 space-y-1.5">
                  {info.properties.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-xs text-white/70">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-terra" /> {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 border-t border-white/10 pt-3 text-xs leading-relaxed text-white/55">{info.fn}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {!info && (
            <div className="pointer-events-none absolute bottom-[8.4rem] left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#10141f]/55 px-4 py-1.5 text-[0.6rem] font-medium tracking-wide text-white/50 backdrop-blur sm:bottom-[9.5rem] lg:block">
              Drag to rotate · scroll to zoom · click a part
            </div>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}
