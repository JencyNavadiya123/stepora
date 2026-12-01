import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import Button from "../common/Button";

const STATS = [
  { value: "10", label: "Global Brands" },
  { value: "500+", label: "Premium Styles" },
  { value: "4.9", label: "Avg. Rating" },
];

export default function Hero() {
  const ease = [0.22, 1, 0.36, 1];

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-ivory via-bg to-bg">
      {/* Decorative shapes */}
      <div className="pointer-events-none absolute -right-20 top-10 h-[560px] w-[560px] rounded-full bg-champagne/25 blur-[90px]" />
      <div className="pointer-events-none absolute left-1/4 top-1/3 h-72 w-72 rounded-full bg-terra/10 blur-[80px]" />

      <div className="container-x relative grid min-h-[calc(100svh-var(--header-h)-36px)] grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12 lg:py-10">
        {/* Left: copy */}
        <div className="order-2 lg:order-1 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink2"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-terra" />
            New Season Collection
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease }}
            className="display-xl text-navy"
          >
            Move beyond
            <br />
            <span className="text-terra">the ordinary.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease }}
            className="lead mt-6 max-w-md"
          >
            Step into your next story. Footwear designed for movement, comfort and everyday
            confidence — from the world's leading brands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.44, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button variant="accent">
              Explore Collection <ArrowRight size={16} />
            </Button>
            <Button variant="ghost" className="!text-navy">
              Discover STEPORA <ArrowUpRight size={16} />
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.58, ease }}
            className="mt-12 flex max-w-md items-center divide-x divide-line"
          >
            {STATS.map((s) => (
              <div key={s.label} className="flex-1 pr-4 first:pl-0 [&:not(:first-child)]:pl-5">
                <p className="font-heading text-2xl font-extrabold text-navy md:text-3xl">{s.value}</p>
                <p className="mt-1 text-xs text-ink2">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: hero shoe */}
        <div className="relative order-1 lg:order-2 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.25, ease }}
            className="relative mx-auto aspect-square w-full max-w-[640px]"
          >
            {/* Backing disc */}
            <div className="absolute inset-[6%] rounded-full bg-gradient-to-br from-white to-ivory shadow-[0_40px_80px_-30px_rgba(17,24,39,0.35)]" />
            {/* Big STEPORA watermark */}
            <span className="absolute inset-0 grid place-items-center">
              <span className="select-none font-heading text-[26vw] font-extrabold leading-none tracking-tighter text-navy/5 lg:text-[13rem]">
                S
              </span>
            </span>

            <motion.img
              src="/products/p2.png"
              alt="STEPORA premium sneaker"
              className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_30px_40px_rgba(17,24,39,0.25)]"
              initial={{ y: 0 }}
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transform: "rotate(-4deg)" }}
            />

            {/* Floating rating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="absolute left-2 top-10 rounded-2xl border border-line bg-white/90 px-4 py-3 shadow-lg backdrop-blur md:left-6"
            >
              <div className="flex items-center gap-1 text-terra">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="mt-1 text-[0.7rem] font-semibold text-navy">Rated 4.9 / 5</p>
              <p className="text-[0.62rem] text-ink2">by 12,400+ runners</p>
            </motion.div>

            {/* Floating price badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.05, duration: 0.5 }}
              className="absolute bottom-10 right-2 rounded-2xl border border-line bg-navy px-5 py-3 text-white shadow-xl md:right-6"
            >
              <p className="text-[0.62rem] uppercase tracking-widest text-white/60">From</p>
              <p className="font-heading text-xl font-extrabold">₹2,999</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
