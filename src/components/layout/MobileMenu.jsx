import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search, Heart, User, ShoppingBag } from "lucide-react";
import { NAV } from "../../data/nav";

export default function MobileMenu({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[60] lg:hidden"
        >
          <div className="absolute inset-0 bg-navy/50 backdrop-blur-sm" onClick={onClose} />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", ease: [0.22, 1, 0.36, 1], duration: 0.42 }}
            className="absolute right-0 top-0 flex h-full w-[84%] max-w-sm flex-col border-l border-line bg-bg p-6 text-ink"
          >
            <div className="mb-10 flex items-center justify-between">
              <span className="font-heading text-lg font-extrabold tracking-[0.26em]">
                STEP<span className="text-terra">O</span>RA
              </span>
              <button aria-label="Close menu" onClick={onClose} className="transition-opacity hover:opacity-60">
                <X size={24} />
              </button>
            </div>

            <ul className="flex flex-col">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, x: 26 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                >
                  <Link
                    to={item.to}
                    onClick={onClose}
                    className="block border-b border-line py-4 font-heading text-2xl font-bold transition-colors hover:text-terra"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 grid grid-cols-4 gap-2">
              {[
                { Icon: Search, label: "Search" },
                { Icon: Heart, label: "Wishlist" },
                { Icon: User, label: "Account" },
                { Icon: ShoppingBag, label: "Bag" },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="flex flex-col items-center gap-1.5 rounded-xl border border-line py-3 text-[0.6rem] uppercase tracking-wider text-ink2 transition-colors hover:border-terra/50 hover:text-terra"
                >
                  <Icon size={18} strokeWidth={1.7} />
                  {label}
                </button>
              ))}
            </div>

            <Link to="/men" onClick={onClose} className="btn btn-accent mt-auto w-full">
              Explore Collection
            </Link>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
