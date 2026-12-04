import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* Three-shoe composition — each shoe is a separate cutout so it can float on its own.
   depth = how far it parallax-shifts with the pointer (front shoe moves most). */
const SHOES = [
  { src: "/products/p2-cut.png", alt: "Navy STEPORA sneaker", cls: "left-[5%] top-[9%] z-10 w-[83%]", rot: -12, dur: 6.6, rng: 14, depth: 10, eager: true },
  { src: "/products/p10-cut.png", alt: "STEPORA sneaker in a second colorway", cls: "right-0 top-[35%] z-20 w-[55%]", rot: 12, dur: 7.8, rng: 11, depth: 16, eager: true },
  { src: "/products/d1-cut.png", alt: "STEPORA sneaker in a light colorway", cls: "bottom-0 left-[2%] z-30 w-[53%]", rot: -7, dur: 5.6, rng: 16, depth: 22, eager: false },
];

export default function StoryShowcase() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [p, setP] = useState({ x: 0, y: 0 }); // pointer offset, -1..1

  const onMove = (e) => {
    if (reduce) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setP({
      x: ((e.clientX - r.left) / r.width - 0.5) * 2,
      y: ((e.clientY - r.top) / r.height - 0.5) * 2,
    });
  };
  const reset = () => setP({ x: 0, y: 0 });

  // parallax translate helper (disabled under reduced motion)
  const tr = (f) => (reduce ? undefined : `translate3d(${(p.x * f).toFixed(2)}px, ${(p.y * f).toFixed(2)}px, 0)`);

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="relative mx-auto aspect-square w-full max-w-[clamp(300px,80vw,560px)]"
    >
      {/* soft atmospheric glow behind the shoes */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#315fa5]/25 blur-[70px]" />
      <div className="pointer-events-none absolute left-1/2 top-[58%] h-[42%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne/15 blur-[60px]" />

      {/* ---------- Animated rings (parallax layer) ---------- */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ transform: tr(18), transition: "transform 0.4s ease-out" }}
      >
        {/* os-drift gives subtle automatic parallax on mobile (no pointer) */}
        <div className="os-drift absolute inset-0">
          {/* static base rings add depth behind the glowing ones */}
          <div className="absolute inset-[6%] rounded-full border border-white/10" />
          <div className="absolute inset-[20%] rounded-full border border-white/[0.07]" />
          <div className="absolute inset-[34%] rounded-full border border-terra/15" />

          {/* outer ring — slow clockwise, champagne-gold sheen */}
          <div
            className="os-ring os-spin-cw"
            style={{
              inset: "6%",
              "--rw": "2.5px",
              background:
                "conic-gradient(from 0deg, transparent 0deg, rgba(227,211,189,0) 30deg, rgba(227,211,189,0.65) 70deg, rgba(227,211,189,0) 120deg, transparent 180deg, rgba(49,99,165,0.35) 250deg, transparent 300deg)",
              filter: "drop-shadow(0 0 7px rgba(227,211,189,0.35))",
            }}
          />
          {/* middle ring — slower counterclockwise, soft blue sheen */}
          <div
            className="os-ring os-spin-ccw"
            style={{
              inset: "20%",
              "--rw": "2px",
              background:
                "conic-gradient(from 90deg, transparent 0deg, rgba(120,170,235,0) 40deg, rgba(120,170,235,0.6) 90deg, rgba(120,170,235,0) 150deg, transparent 220deg, rgba(227,211,189,0.3) 290deg, transparent 340deg)",
              filter: "drop-shadow(0 0 6px rgba(120,170,235,0.3))",
            }}
          />
          {/* inner ring — very slow subtle orbit */}
          <div
            className="os-ring os-spin-slow"
            style={{
              inset: "34%",
              "--rw": "1.5px",
              background:
                "conic-gradient(from 200deg, transparent 0deg, rgba(227,211,189,0) 60deg, rgba(227,211,189,0.45) 110deg, rgba(227,211,189,0) 170deg, transparent 360deg)",
            }}
          />

          {/* golden light travelling around the outer ring */}
          <div className="os-orbit os-spin-cw" style={{ inset: "6%", animationDuration: "9s" }}>
            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne shadow-[0_0_14px_4px_rgba(227,211,189,0.85)]" />
          </div>
          {/* illuminated particle on the middle ring */}
          <div className="os-orbit os-spin-ccw" style={{ inset: "20%", animationDuration: "7s" }}>
            <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 shadow-[0_0_8px_2px_rgba(255,255,255,0.6)]" />
          </div>
          {/* particle on the inner ring */}
          <div className="os-orbit os-spin-cw" style={{ inset: "34%", animationDuration: "12s" }}>
            <span className="absolute left-1/2 top-0 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-terra/90 shadow-[0_0_7px_2px_rgba(217,119,69,0.7)]" />
          </div>
        </div>
      </div>

      {/* grounding shadow under the shoes */}
      <div className="pointer-events-none absolute bottom-[8%] left-1/2 h-10 w-[66%] -translate-x-1/2 rounded-full bg-black/45 blur-2xl" />

      {/* ---------- Shoes (each floats at its own speed + subtle tilt) ---------- */}
      {SHOES.map((s, i) => (
        <div
          key={s.src}
          className={`absolute ${s.cls}`}
          style={{ transform: tr(s.depth), transition: "transform 0.5s ease-out" }}
        >
          <motion.img
            src={s.src}
            alt={s.alt}
            loading={s.eager ? "eager" : "lazy"}
            className="w-full drop-shadow-2xl transition-transform duration-700 hover:scale-105"
            style={{ rotate: s.rot }}
            animate={reduce ? undefined : { y: [0, -s.rng, 0], rotate: [s.rot, s.rot + (i % 2 ? 1.6 : -1.6), s.rot] }}
            transition={reduce ? undefined : { duration: s.dur, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      ))}

      {/* ---------- Glass badge with gentle glow ---------- */}
      <div className="os-badge-glow absolute right-0 top-[6%] z-40 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur-md sm:text-[0.65rem]">
        The STEPORA edit
      </div>
    </div>
  );
}
