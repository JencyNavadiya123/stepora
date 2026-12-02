import { useState, useMemo, useEffect } from "react";
import { useParams, Navigate, Link, useNavigate } from "react-router-dom";
import { Heart, ShoppingBag, Camera, Truck, RotateCcw, ShieldCheck, Check, Box, ZoomIn, ZoomOut } from "lucide-react";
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
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!product) return;
    const firstColor = product.colors[0];
    setColor(firstColor);
    setActiveImg(firstColor?.imgs?.[0] || firstColor?.img || product.image);
    setSize(null);
    setErr(false);
    setAdded(false);
    setZoom(1);
  }, [product?.id]);

  useEffect(() => {
    setZoom(1);
  }, [activeImg]);

  const similar = useMemo(() => {
    if (!product) return [];
    const same = byBrand(product.brand).filter((p) => p.id !== product.id);
    const pool = same.length >= 4 ? same : PRODUCTS.filter((p) => p.id !== product.id);
    return pool.slice(0, 4);
  }, [product]);

  // Gallery is assembled AUTOMATICALLY for every product — no per-product config.
  // We build a candidate list from: the selected colorway's own images, derived
  // angle variants of its studio shot (-b rear / -t top / -s side / -2 / -3), the
  // worn-on-model photo (/worn/<same-file>), then every other colorway. Each
  // candidate is probed in the browser and only the ones that actually load are
  // kept — so a brand-new product shows a rich gallery the moment its files exist,
  // and never shows a broken thumbnail.
  const [gallery, setGallery] = useState([]);

  useEffect(() => {
    if (!product || !color) return;
    const primary = (color.imgs?.length ? color.imgs[0] : color.img) || product.image;
    const dot = primary.lastIndexOf(".");
    const base = primary.slice(0, dot);
    const ext = primary.slice(dot) || ".png";
    const file = primary.split("/").pop();

    const candidates = [];
    (color.imgs?.length ? color.imgs : [color.img]).forEach((i) => candidates.push(i));
    ["-b", "-t", "-s", "-2", "-3", "-4"].forEach((suf) => candidates.push(base + suf + ext));
    candidates.push("/worn/" + file);
    product.colors
      .filter((c) => c.name !== color.name)
      .forEach((c) => (c.imgs?.length ? c.imgs : [c.img]).forEach((i) => candidates.push(i)));

    const uniq = [...new Set(candidates.filter(Boolean))];
    let alive = true;
    Promise.all(
      uniq.map(
        (src) =>
          new Promise((res) => {
            const im = new Image();
            im.onload = () => res(im.naturalWidth > 1 ? src : null);
            im.onerror = () => res(null);
            im.src = src;
          })
      )
    ).then((valid) => {
      if (!alive) return;
      const list = valid.filter(Boolean).slice(0, 8);
      setGallery(list.length ? list : [primary]);
    });
    return () => {
      alive = false;
    };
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
            <img
              src={image}
              alt={product.name}
              className="h-full w-full object-contain p-8 transition-transform duration-300 ease-out"
              style={{ transform: `scale(${zoom})` }}
            />
            <div className="absolute bottom-4 right-4 z-10 flex items-center gap-1 rounded-full border border-line bg-white/90 p-1 shadow-md backdrop-blur">
              <button
                type="button"
                aria-label="Zoom out"
                title="Zoom out"
                disabled={zoom <= 1}
                onClick={() => setZoom((value) => Math.max(1, value - 0.25))}
                className="grid h-9 w-9 place-items-center rounded-full text-navy transition-colors hover:bg-bg disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ZoomOut size={17} />
              </button>
              <span className="min-w-10 text-center text-xs font-semibold tabular-nums text-ink2">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                aria-label="Zoom in"
                title="Zoom in"
                disabled={zoom >= 2.5}
                onClick={() => setZoom((value) => Math.min(2.5, value + 0.25))}
                className="grid h-9 w-9 place-items-center rounded-full text-navy transition-colors hover:bg-bg disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ZoomIn size={17} />
              </button>
              <button
                type="button"
                aria-label="Reset zoom"
                title="Reset zoom"
                disabled={zoom === 1}
                onClick={() => setZoom(1)}
                className="grid h-9 w-9 place-items-center rounded-full text-navy transition-colors hover:bg-bg disabled:cursor-not-allowed disabled:opacity-40"
              >
                <RotateCcw size={15} />
              </button>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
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
            <button onClick={() => navigate(`/try-on?product=${product.id}`)} className="btn btn-ghost !text-navy">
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
