import { useState, useMemo } from "react";
import { useParams, Navigate, Link, useNavigate } from "react-router-dom";
import { Heart, ShoppingBag, Camera, Truck, RotateCcw, ShieldCheck, Check, ExternalLink, Box } from "lucide-react";
import Breadcrumb from "../components/common/Breadcrumb";
import Rating from "../components/common/Rating";
import PriceDisplay from "../components/common/PriceDisplay";
import Section from "../components/common/Section";
import SectionHeading from "../components/common/SectionHeading";
import ProductGrid from "../components/common/ProductGrid";
import { getProduct, PRODUCTS, byBrand } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function ProductDetails() {
  const { id } = useParams();
  const product = getProduct(id);
  const cart = useCart();
  const wishlist = useWishlist();
  const navigate = useNavigate();

  const [color, setColor] = useState(product?.colors[0]);
  const [activeImg, setActiveImg] = useState(product?.colors[0]?.imgs?.[0] || product?.image);
  const [size, setSize] = useState(null);
  const [err, setErr] = useState(false);
  const [added, setAdded] = useState(false);

  const similar = useMemo(() => {
    if (!product) return [];
    const same = byBrand(product.brand).filter((p) => p.id !== product.id);
    const pool = same.length >= 4 ? same : PRODUCTS.filter((p) => p.id !== product.id);
    return pool.slice(0, 4);
  }, [product]);

  // Gallery = the SELECTED colorway's own angles (side / rear / top of the same
  // shoe), then the product's other colorways — all genuinely this product.
  const gallery = useMemo(() => {
    if (!product || !color) return [];
    const imgs = [...(color.imgs || [color.img])];
    product.colors.filter((c) => c.name !== color.name).forEach((c) => imgs.push(c.img));
    return [...new Set(imgs)].slice(0, 6);
  }, [product, color]);

  if (!product) return <Navigate to="/" replace />;

  const image = activeImg;

  const pickColor = (c) => {
    setColor(c);
    setActiveImg(c.imgs?.[0] || c.img);
  };

  const addToCart = () => {
    if (!size) {
      setErr(true);
      return;
    }
    cart.add(product, { size, color: color?.name });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const saved = wishlist.has(product.id);

  return (
    <>
      <div className="container-x pt-8">
        <Breadcrumb
          trail={[
            { label: product.brandName, to: `/brands/${product.brand}` },
            { label: product.name },
          ]}
        />
      </div>

      <div className="container-x grid gap-10 py-8 lg:grid-cols-2 lg:py-12">
        {/* Gallery */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-line bg-white">
            {product.badge && (
              <span className="absolute left-4 top-4 z-10 rounded-full bg-terra px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white">
                {product.badge}
              </span>
            )}
            <img src={image} alt={product.name} className="h-full w-full object-contain p-8" />
          </div>
          <div className="mt-4 grid grid-cols-5 gap-3">
            {gallery.map((src, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(src)}
                className={`aspect-square overflow-hidden rounded-xl border bg-white transition-colors ${activeImg === src ? "border-terra ring-1 ring-terra" : "border-line hover:border-navy"}`}
              >
                <img src={src} alt={`${product.name} view ${i + 1}`} className="h-full w-full object-contain p-2" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <Link to={`/brands/${product.brand}`} className="text-sm font-semibold uppercase tracking-wider text-terra hover:underline">
            {product.brandName}
          </Link>
          <h1 className="mt-2 font-heading text-3xl font-extrabold text-navy md:text-4xl">{product.name}</h1>
          <Rating value={product.rating} reviews={product.reviews} size={16} className="mt-3" />

          <div className="mt-5">
            <PriceDisplay price={product.price} originalPrice={product.originalPrice} className="[&_span:first-child]:text-2xl" />
          </div>

          <p className="mt-5 text-[0.95rem] leading-relaxed text-ink2">{product.description}</p>

          {/* Colors */}
          <div className="mt-7">
            <p className="text-sm font-bold text-navy">Color: <span className="font-normal text-ink2">{color?.name}</span></p>
            <div className="mt-3 flex gap-3">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => pickColor(c)}
                  title={c.name}
                  className={`h-10 w-10 rounded-full border-2 transition-transform hover:scale-110 ${color?.name === c.name ? "border-terra" : "border-line"}`}
                  style={{ background: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mt-7">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-navy">Select size (UK)</p>
              <button className="text-xs font-semibold text-terra hover:underline">Size guide</button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => { setSize(s); setErr(false); }}
                  className={`grid h-11 w-11 place-items-center rounded-xl border text-sm font-medium transition-colors ${size === s ? "border-navy bg-navy text-white" : "border-line text-ink hover:border-navy"}`}
                >
                  {s}
                </button>
              ))}
            </div>
            {err && <p className="mt-2 text-xs text-red-500">Please select a size first.</p>}
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={addToCart} className="btn btn-primary flex-1 sm:flex-none">
              {added ? <><Check size={16} /> Added</> : <><ShoppingBag size={16} /> Add to bag</>}
            </button>
            <button
              onClick={() => wishlist.toggle(product.id)}
              className="btn btn-ghost !text-navy"
            >
              <Heart size={16} fill={saved ? "#D97745" : "none"} stroke={saved ? "#D97745" : "currentColor"} />
              {saved ? "Saved" : "Wishlist"}
            </button>
            <button onClick={() => navigate("/try-on")} className="btn btn-ghost !text-navy">
              <Camera size={16} /> Try on
            </button>
          </div>

          {/* Trust row */}
          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-line pt-6 text-center">
            {[
              { Icon: Truck, t: "Free shipping", s: "Over ₹4,999" },
              { Icon: RotateCcw, t: "30-day returns", s: "Easy & free" },
              { Icon: ShieldCheck, t: "2-yr warranty", s: "Guaranteed" },
            ].map(({ Icon, t, s }) => (
              <div key={t} className="flex flex-col items-center gap-1.5">
                <Icon size={20} className="text-terra" />
                <p className="text-xs font-bold text-navy">{t}</p>
                <p className="text-[0.68rem] text-ink2">{s}</p>
              </div>
            ))}
          </div>

          {/* Details */}
          <div className="mt-8 space-y-5">
            <div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">Features</h3>
              <ul className="mt-3 space-y-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-ink2">
                    <Check size={16} className="mt-0.5 shrink-0 text-terra" /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">Material</h3>
              <p className="mt-2 text-sm text-ink2">{product.material}</p>
            </div>
            <a href={product.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-terra hover:underline">
              View {product.brandName} official site <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Similar */}
      <Section tone="white">
        <SectionHeading eyebrow="You may also like" title="Similar styles." />
        <ProductGrid products={similar} />
      </Section>
    </>
  );
}
