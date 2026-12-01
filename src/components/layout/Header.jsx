import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Search, Heart, ShoppingBag, User, Menu, ChevronDown } from "lucide-react";
import { NAV, MEGA } from "../../data/nav";
import AnnouncementBar from "./AnnouncementBar";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(null);
  const navigate = useNavigate();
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
    { Icon: Search, label: "Search", to: "/search" },
    { Icon: User, label: "Account", to: "/account" },
    { Icon: Heart, label: "Wishlist", to: "/wishlist", badge: wishlist.count },
    { Icon: ShoppingBag, label: "Shopping bag", to: "/cart", badge: cart.count },
  ];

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

          <ul className="hidden lg:flex items-center gap-9 text-[0.86rem] tracking-[0.03em]">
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
            <button aria-label="Search" onClick={() => navigate("/search")} className="transition-opacity hover:opacity-60 sm:hidden">
              <Search size={20} strokeWidth={1.7} />
            </button>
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

        <AnimatePresence>{mega && <MegaMenu active={mega} />}</AnimatePresence>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
