import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const CARDS = [
  { to: "/men", label: "Men", copy: "Performance & everyday", img: "/products/p5.png", bg: "from-navy to-[#1c2740]", text: "text-white" },
  { to: "/women", label: "Women", copy: "Light, fast, effortless", img: "/products/p3.png", bg: "from-ivory to-white", text: "text-navy" },
  { to: "/kids", label: "Kids", copy: "Built for adventure", img: "/products/p8.png", bg: "from-champagne/40 to-ivory", text: "text-navy" },
];

export default function CategoryShowcase() {
  return (
    <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
      {CARDS.map((c, i) => (
        <motion.div
          key={c.label}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
        >
          <Link
            to={c.to}
            className={`group relative flex h-[clamp(290px,70vw,340px)] flex-col justify-between overflow-hidden rounded-3xl border border-line bg-gradient-to-br ${c.bg} p-6 sm:h-[340px] sm:p-7 ${c.text}`}
          >
            <div className="relative z-10">
              <p className="eyebrow !text-current opacity-70">Shop</p>
              <h3 className="display-lg mt-1 !text-[2.4rem]">{c.label}</h3>
              <p className="mt-1 text-sm opacity-80">{c.copy}</p>
            </div>
            <img
              src={c.img}
              alt={c.label}
              className="pointer-events-none absolute -bottom-6 -right-4 w-[75%] rotate-[-8deg] object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-105 group-hover:rotate-[-4deg]"
            />
            <span className="relative z-10 inline-flex w-fit items-center gap-1.5 text-sm font-semibold uppercase tracking-wider">
              Explore <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </span>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
