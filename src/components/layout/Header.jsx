import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Heart, ShoppingBag, User, Menu, ChevronDown, ArrowUpRight } from "lucide-react";
import { NAV, MEGA } from "../../data/nav";
import { PRODUCTS } from "../../data/products";
import { inr } from "../../utils/format";
import AnnouncementBar from "./AnnouncementBar";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(null);
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();

  // Live suggestions from the product catalogue
  const suggestions = useMemo(() => {
    const t = query.trim().toLowerCase();
    if (!t) return [];
    return PRODUCTS.filter((p) =>
      [p.name, p.brandName, p.category, p.gender, p.badge]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(t)
    ).slice(0, 6);
  }, [query]);

  const goToProduct = (id) => {
    setQuery("");
    setFocused(false);
    navigate(`/product/${id}`);
  };

  const submitSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    setFocused(false);
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };
  const cart = useCart();
  const wishlist = useWishlist();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || mega;

  const ICONS = [
    { Icon: User, label: "Account", to: "/account" },
    { Icon: Heart, label: "Wishlist", to: "/wishlist", badge: wishlist.count },
    { Icon: ShoppingBag, label: "Shopping bag", to: "/cart", badge: cart.count },
  ];

  // Reusable gradient-outline search field + live suggestions dropdown
  // (used both inline on desktop and full-width on smaller screens)
  const showPanel = focused && query.trim().length > 0;
  const searchField = (
    <div className="relative w-full">
      <div className="group w-full rounded-full bg-gradient-to-r from-champagne via-terra to-navy p-[1.5px] opacity-80 shadow-[6px_6px_14px_rgba(17,24,39,0.10),-6px_-6px_14px_rgba(255,255,255,0.9)] transition-all duration-300 hover:opacity-100 focus-within:opacity-100 focus-within:shadow-[0_0_0_3px_rgba(193,120,80,0.15)]">
        <form onSubmit={submitSearch} className="flex h-[40px] items-center gap-3 rounded-full bg-bg px-5">
          <Search size={18} strokeWidth={1.9} className="shrink-0 text-ink2 transition-colors group-focus-within:text-terra" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 150)}
            placeholder="Search for shoes, brands…"
            className="min-w-0 flex-1 bg-transparent text-[0.95rem] text-navy outline-none placeholder:text-ink2/70"
          />
          {query && (
            <button
              type="submit"
              aria-label="Search"
              className="shrink-0 rounded-full bg-navy px-3 py-1 text-[0.7rem] font-semibold text-white transition-colors hover:bg-terra"
            >
              Go
            </button>
          )}
        </form>
      </div>

      <AnimatePresence>
        {showPanel && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.16 }}
            className="absolute inset-x-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_-24px_rgba(17,24,39,0.35)]"
          >
            {suggestions.length > 0 ? (
              <>
                <p className="px-4 pt-3 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink2">Products</p>
                <ul className="py-1">
                  {suggestions.map((p) => (
                    <li key={p.id}>
                      <button
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => goToProduct(p.id)}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-bg"
                      >
                        <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-lg border border-line bg-bg">
                          <img src={p.image} alt="" className="h-full w-full object-contain p-1" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[0.7rem] font-semibold uppercase tracking-wider text-ink2">{p.brandName}</span>
                          <span className="block truncate text-sm font-semibold text-navy">{p.name}</span>
                        </span>
                        <span className="shrink-0 font-heading text-sm font-bold text-navy">{inr(p.price)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <button
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={submitSearch}
                  className="flex w-full items-center justify-between border-t border-line px-4 py-3 text-sm font-semibold text-navy transition-colors hover:bg-bg hover:text-terra"
                >
                  See all results for “{query.trim()}” <ArrowUpRight size={15} />
                </button>
              </>
            ) : (
              <div className="px-4 py-6 text-center">
                <p className="text-sm font-semibold text-navy">No matches for “{query.trim()}”</p>
                <p className="mt-1 text-xs text-ink2">Try a brand, style or category.</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <>
      <AnnouncementBar />

      <header
        onMouseLeave={() => setMega(null)}
        className={`sticky top-0 z-40 text-ink transition-all duration-500 ${
          solid
            ? "bg-bg/90 backdrop-blur-xl border-b border-line shadow-[0_6px_30px_-20px_rgba(17,24,39,0.45)]"
            : "bg-bg/75 backdrop-blur-md border-b border-line"
        }`}
      >
        <nav className="container-x flex h-[var(--header-h)] items-center justify-between">
          <Link to="/" className="font-heading text-xl md:text-2xl font-extrabold tracking-[0.28em] select-none">
            STEP<span className="text-terra">O</span>RA
          </Link>

          <ul className="hidden lg:flex items-center gap-6 xl:gap-9 text-[0.86rem] tracking-[0.03em]">
            {NAV.map((item) => {
              const hasMega = MEGA[item.label];
              return (
                <li key={item.label} onMouseEnter={() => setMega(hasMega ? item.label : null)}>
                  <Link to={item.to} className="nav-link inline-flex items-center gap-1 py-6">
                    {item.label}
                    {hasMega && <ChevronDown size={13} className="opacity-50" />}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Inline search bar — widescreen (xl+) where there's room */}
          <div className="mx-6 hidden max-w-md flex-1 xl:block">{searchField}</div>

          <div className="flex items-center gap-4 md:gap-5">
            {ICONS.map(({ Icon, label, to, badge }) => (
              <button
                key={label}
                aria-label={label}
                onClick={() => navigate(to)}
                className="relative hidden transition-opacity hover:opacity-60 sm:block"
              >
                <Icon size={19} strokeWidth={1.7} />
                {badge > 0 && (
                  <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-terra text-[9px] font-bold text-white">
                    {badge}
                  </span>
                )}
              </button>
            ))}
            <button aria-label="Bag" onClick={() => navigate("/cart")} className="relative transition-opacity hover:opacity-60 sm:hidden">
              <ShoppingBag size={20} strokeWidth={1.7} />
              {cart.count > 0 && (
                <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-terra text-[9px] font-bold text-white">
                  {cart.count}
                </span>
              )}
            </button>
            <button aria-label="Open menu" onClick={() => setOpen(true)} className="transition-opacity hover:opacity-60 lg:hidden">
              <Menu size={23} strokeWidth={1.7} />
            </button>
          </div>
        </nav>

        {/* Full-width search row — laptops, tablets and mobile (hidden on xl where the inline bar shows) */}
        <div className="container-x pb-3 xl:hidden">{searchField}</div>

        <AnimatePresence>{mega && <MegaMenu active={mega} />}</AnimatePresence>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
