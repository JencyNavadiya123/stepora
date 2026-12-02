import { Link } from "react-router-dom";
import { Camera, Globe, AtSign, Play, ArrowUp, CreditCard } from "lucide-react";
import Newsletter from "../common/Newsletter";

const COLS = [
  {
    title: "Shop",
    links: [
      ["Men", "/men"], ["Women", "/women"], ["Kids", "/kids"],
      ["Categories", "/categories"], ["Brands", "/brands"],
    ],
  },
  {
    title: "Customer Service",
    links: [
      ["Contact Us", "/our-story"], ["FAQs", "/our-story"], ["Shipping Info", "/our-story"],
      ["Returns & Exchanges", "/our-story"], ["Track Order", "/our-story"],
    ],
  },
  {
    title: "About STEPORA",
    links: [
      ["Our Story", "/our-story"], ["Brands", "/brands"],
      ["Virtual Try-On", "/try-on"], ["Wishlist", "/wishlist"],
    ],
  },
];

const SOCIAL = [
  { Icon: Camera, label: "Instagram" },
  { Icon: Globe, label: "Facebook" },
  { Icon: AtSign, label: "Pinterest" },
  { Icon: Play, label: "YouTube" },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden border-t border-line bg-ivory text-ink">
      <div className="container-x relative py-16 md:py-24">
        {/* Top: brand + newsletter */}
        <div className="grid gap-12 border-b border-line pb-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(400px,0.9fr)] lg:items-start lg:gap-16">
          <div className="max-w-sm">
            <Link to="/" className="font-heading text-2xl sm:text-3xl font-extrabold tracking-[0.2em] sm:tracking-[0.26em]">
              STEP<span className="text-terra">O</span>RA
            </Link>
            <p className="lead mt-4">
              Move with your style. Premium footwear designed for movement, comfort and everyday
              confidence — for every step of your journey.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white/40 text-ink/70 transition-all hover:-translate-y-0.5 hover:border-terra hover:bg-white hover:text-terra hover:shadow-sm"
                >
                  <Icon size={17} strokeWidth={1.7} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:justify-self-end">
            <Newsletter />
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 font-heading text-sm font-bold uppercase tracking-[0.12em]">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="text-sm text-ink2 transition-colors hover:text-terra">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="mb-4 font-heading text-sm font-bold uppercase tracking-[0.12em]">Connect</h4>
            <ul className="space-y-3">
              {SOCIAL.map(({ label }) => (
                <li key={label}>
                  <a href="#" className="text-sm text-ink2 transition-colors hover:text-terra">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-ink2">© {new Date().getFullYear()} STEPORA. All rights reserved.</p>
          <div className="flex items-center gap-2">
            {["VISA", "MC", "AMEX", "PAY"].map((p) => (
              <span key={p} className="inline-flex h-7 items-center gap-1 rounded-md border border-line bg-white px-2 text-[0.6rem] font-semibold tracking-wider text-ink2">
                <CreditCard size={12} /> {p}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-5 text-xs text-ink2">
            <a href="#" className="transition-colors hover:text-ink">Privacy</a>
            <a href="#" className="transition-colors hover:text-ink">Terms</a>
            <button
              onClick={scrollTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-ink transition-colors hover:border-terra hover:text-terra"
            >
              Top <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
