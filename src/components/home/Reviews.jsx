import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const REVIEWS = [
  { name: "Aisha K.", role: "Marathon runner", text: "The most comfortable pair I've owned. STEPORA's cushioning genuinely changed my long runs.", stars: 5 },
  { name: "Daniel M.", role: "Everyday wearer", text: "Premium feel, fast shipping and the fit is spot on. The try-on preview helped me pick the right style.", stars: 5 },
  { name: "Priya S.", role: "Gym regular", text: "Stable, lightweight and they look fantastic. Easily my go-to training shoe now.", stars: 4 },
];

export default function Reviews() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {REVIEWS.map((r, i) => (
        <motion.div
          key={r.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="relative rounded-2xl border border-line bg-white p-7"
        >
          <Quote size={34} className="text-champagne/50" fill="currentColor" strokeWidth={0} />
          <div className="mt-3 flex gap-0.5 text-terra">
            {[...Array(5)].map((_, s) => (
              <Star key={s} size={14} fill={s < r.stars ? "currentColor" : "none"} strokeWidth={s < r.stars ? 0 : 1.5} className={s < r.stars ? "" : "text-ink2/40"} />
            ))}
          </div>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink">{r.text}</p>
          <div className="mt-5 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-navy font-heading text-sm font-bold text-white">
              {r.name[0]}
            </span>
            <div>
              <p className="text-sm font-bold text-navy">{r.name}</p>
              <p className="text-xs text-ink2">{r.role}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
