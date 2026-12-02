import { Link, useNavigate } from "react-router-dom";
import { Heart, ShoppingBag, Camera } from "lucide-react";
import { motion } from "framer-motion";
import Rating from "./Rating";
import PriceDisplay from "./PriceDisplay";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";

const badgeColor = {
  New: "bg-navy text-white",
  Sale: "bg-terra text-white",
  Trending: "bg-champagne text-navy",
  Bestseller: "bg-white text-navy border border-line",
};

export default function ProductCard({ product }) {
  const wishlist = useWishlist();
  const cart = useCart();
  const navigate = useNavigate();
  const saved = wishlist.has(product.id);

  const tryOn = (e) => {
    e.preventDefault();
    navigate(`/try-on?product=${product.id}`);
  };

  const quickAdd = (e) => {
    e.preventDefault();
    cart.add(product, {
      size: product.sizes[Math.floor(product.sizes.length / 2)],
      color: product.colors[0]?.name,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-white">
          {product.badge && (
            <span className={`absolute left-3 top-3 z-10 rounded-full px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-wider ${badgeColor[product.badge] || "bg-navy text-white"}`}>
              {product.badge}
            </span>
          )}
          <button
            aria-label="Toggle wishlist"
            onClick={(e) => {
              e.preventDefault();
              wishlist.toggle(product.id);
            }}
            className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-line bg-white/90 text-ink backdrop-blur transition-colors hover:text-terra"
          >
            <Heart size={16} fill={saved ? "#D97745" : "none"} stroke={saved ? "#D97745" : "currentColor"} strokeWidth={1.8} />
          </button>

          <button
            aria-label="Virtual try-on"
            title="Virtual try-on"
            onClick={tryOn}
            className="absolute right-3 top-14 z-10 grid h-9 w-9 place-items-center rounded-full border border-line bg-white/90 text-ink backdrop-blur transition-colors hover:text-terra"
          >
            <Camera size={16} strokeWidth={1.8} />
          </button>

          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          />

          <button
            onClick={quickAdd}
            className="absolute inset-x-3 bottom-3 flex translate-y-14 items-center justify-center gap-2 rounded-full bg-navy py-2.5 text-xs font-semibold uppercase tracking-wider text-white opacity-0 transition-all duration-300 hover:bg-terra group-hover:translate-y-0 group-hover:opacity-100"
          >
            <ShoppingBag size={14} /> Quick add
          </button>
        </div>

        <div className="mt-3.5">
          <div className="flex items-center justify-between">
            <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-ink2">{product.brandName}</p>
            <div className="flex items-center gap-1">
              {product.colors.slice(0, 4).map((c) => (
                <span key={c.name} className="h-3 w-3 rounded-full border border-line" style={{ background: c.hex }} />
              ))}
            </div>
          </div>
          <h3 className="mt-1 font-heading text-[0.98rem] font-bold leading-snug text-navy transition-colors group-hover:text-terra">
            {product.name}
          </h3>
          <Rating value={product.rating} reviews={product.reviews} className="mt-1.5" />
          <PriceDisplay price={product.price} originalPrice={product.originalPrice} className="mt-2" />
        </div>
      </Link>
    </motion.div>
  );
}
