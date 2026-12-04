import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Info, Hand, Check } from "lucide-react";
import Breadcrumb from "../components/common/Breadcrumb";
import { byGender, getProduct } from "../data/products";
import { BRANDS } from "../data/brands";

const GENDERS = ["men", "women", "kids"];

// Many products ship a background-removed cutout at /products/<name>-cut.png.
// Prefer it for a clean, elegant card; fall back to the studio image if there
// is no cutout, so every product still shows something.
const cutFor = (image) => {
  if (!image) return null;
  return image.replace(/(\.[a-z0-9]+)$/i, "-cut$1");
};

// Image that tries the cutout first and falls back to the original on error.
function CutoutImage({ image, alt, className }) {
  const [src, setSrc] = useState(cutFor(image) || image);
  useEffect(() => setSrc(cutFor(image) || image), [image]);
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => src !== image && setSrc(image)}
      className={className}
    />
  );
}

// Each product has a pre-rendered "wearing" photo at /worn/<design>.png (shoe on a
// matching model's foot). Fall back to the studio shot if one is missing.
const wornFor = (product) => {
  if (!product) return null;
  const base = product.image.split("/").pop(); // e.g. "p2.png"
  return `/worn/${base}`;
};

export default function VirtualTryOn() {
  const [params] = useSearchParams();
  // Product passed from a product page (?product=id) — preselect it.
  const initial = useMemo(() => {
    const id = params.get("product");
    return id ? getProduct(id) : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [gender, setGender] = useState(initial?.gender || "men");
  const [brand, setBrand] = useState("all");
  const [product, setProduct] = useState(initial || null);
  const [size, setSize] = useState(
    initial ? initial.sizes[Math.floor(initial.sizes.length / 2)] : null
  );
  const [imgOk, setImgOk] = useState(true);
  const [dragOver, setDragOver] = useState(false);

  const pool = byGender(gender).filter((p) => brand === "all" || p.brand === brand);

  const selectProduct = (p) => {
    if (!p) return;
    setProduct(p);
    setSize(p.sizes[Math.floor(p.sizes.length / 2)]);
  };

  // When the ?product= id in the URL changes (e.g. clicking "Try on" on any shoe
  // while already on this page), jump straight to that product.
  useEffect(() => {
    const id = params.get("product");
    if (!id) return;
    const p = getProduct(id);
    if (p && p.id !== product?.id) {
      setGender(p.gender);
      setBrand("all");
      setProduct(p);
      setSize(p.sizes[Math.floor(p.sizes.length / 2)]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  useEffect(() => {
    if (!product || !pool.find((p) => p.id === product.id)) {
      const first = pool[0] || null;
      setProduct(first);
      setSize(first?.sizes[Math.floor((first?.sizes.length || 1) / 2)] || null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gender, brand]);

  useEffect(() => setImgOk(true), [product]);

  // Drop handler — a shoe card dropped onto the model stage swaps the worn photo.
  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const id = e.dataTransfer.getData("text/plain");
    const p = id && getProduct(id);
    if (p) selectProduct(p);
  };

  // Prefer a "worn on a model" image at /worn/<design>.png. If a product doesn't
  // have one yet (e.g. a brand-new product), fall back to its studio shot so the
  // try-on still works for EVERY product — no per-product setup required.
  const worn = wornFor(product);
  const showingWorn = imgOk && !!worn;
  const stageSrc = showingWorn ? worn : product?.image;

  return (
    <div className="container-x py-10 md:py-14">
      <Breadcrumb trail={[{ label: "Virtual Try-On" }]} />
      <div className="mt-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-terra">Virtual Fitting Room</p>
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-navy">Virtual Try-On</h1>
        </div>
        <p className="max-w-md text-sm text-ink2">
          Drag any shoe onto the model to see it worn — or tap a style to try it on. Works with every product in the catalog.
        </p>
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-xl border border-terra/30 bg-terra/5 px-4 py-3 text-sm text-ink">
        <Info size={18} className="mt-0.5 shrink-0 text-terra" />
        <p>
          <strong className="text-navy">Preview only.</strong> These are illustrative "worn" visuals on a
          model, not a true fit measurement — size suggestions are estimates. Check the size guide before
          ordering.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Worn preview — drop zone */}
        <div className="lg:col-span-7">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setDragOver(false);
            }}
            onDrop={handleDrop}
            aria-label="Model stage. Drop a shoe here to try it on."
            className={`relative aspect-[4/5] w-full overflow-hidden rounded-3xl border bg-gradient-to-b from-[#eef0f1] to-[#e3e5e7] transition-all ${
              dragOver ? "border-terra ring-4 ring-terra/20" : "border-line"
            }`}
          >
            {showingWorn ? (
              <img
                key={stageSrc}
                src={stageSrc}
                alt={product ? `${product.brandName} ${product.name} worn` : "Try-on preview"}
                onError={() => setImgOk(false)}
                className="h-full w-full object-cover"
              />
            ) : (
              product && (
                <CutoutImage
                  key={product.id}
                  image={product.image}
                  alt={`${product.brandName} ${product.name} preview`}
                  className="h-full w-full object-contain p-8 md:p-12"
                />
              )
            )}
            {/* Mode badge — tells the shopper whether this is a true worn shot
                or a studio preview (shown for products without a worn image). */}
            {product && (
              <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-wider text-navy backdrop-blur">
                {showingWorn ? "Worn on model" : "Studio preview"}
              </span>
            )}
            {product && (
              <div className="absolute bottom-4 left-4 rounded-xl bg-white/90 px-4 py-2.5 backdrop-blur">
                <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-ink2">{product.brandName}</p>
                <p className="font-heading text-sm font-bold text-navy">{product.name}</p>
              </div>
            )}
            {/* Hint + drag overlay */}
            {!dragOver && (
              <span className="pointer-events-none absolute bottom-4 right-4 hidden items-center gap-1.5 rounded-full bg-navy/80 px-3 py-1.5 text-[0.65rem] font-semibold text-white backdrop-blur sm:flex">
                <Hand size={13} /> Drag a shoe here
              </span>
            )}
            {dragOver && (
              <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center bg-navy/10">
                <span className="rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white shadow-xl">
                  Drop to try it on
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Selection */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-line bg-white p-6">
            <h2 className="font-heading text-lg font-bold text-navy">Choose your pair</h2>

            <Field label="Audience">
              <div className="flex gap-2">
                {GENDERS.map((g) => (
                  <button
                    key={g}
                    onClick={() => setGender(g)}
                    className={`flex-1 rounded-lg border px-3 py-2 text-sm capitalize transition-colors ${gender === g ? "border-navy bg-navy text-white" : "border-line text-ink hover:border-navy"}`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Brand">
              <select value={brand} onChange={(e) => setBrand(e.target.value)} className="h-11 w-full rounded-lg border border-line bg-white px-3 text-sm outline-none focus:border-terra">
                <option value="all">All brands</option>
                {BRANDS.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
              </select>
            </Field>

            <Field label="Drag a style onto the model — or tap it">
              <div className="grid max-h-72 grid-cols-3 gap-2 overflow-y-auto pr-1">
                {pool.map((p) => (
                  <button
                    key={p.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/plain", p.id);
                      e.dataTransfer.effectAllowed = "copy";
                    }}
                    onClick={() => selectProduct(p)}
                    className={`group relative cursor-grab overflow-hidden rounded-xl border-2 bg-gradient-to-b from-white to-[#f3f2ee] p-1 transition-colors active:cursor-grabbing ${product?.id === p.id ? "border-terra" : "border-line hover:border-navy"}`}
                    title={`Drag ${p.name} onto the model or tap to try on`}
                  >
                    <CutoutImage image={p.image} alt={p.name} className="aspect-square w-full object-contain transition-transform duration-300 group-hover:scale-110" />
                    {product?.id === p.id && (
                      <span className="absolute right-1 top-1 grid h-5 w-5 place-items-center rounded-full bg-terra text-white">
                        <Check size={12} />
                      </span>
                    )}
                  </button>
                ))}
                {!pool.length && <p className="col-span-3 text-sm text-ink2">No styles for this filter.</p>}
              </div>
            </Field>

            {product && (
              <>
                <p className="mt-5 text-sm font-bold text-navy">{product.brandName} · {product.name}</p>
                <Field label="Size (estimate)">
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSize(s)}
                        className={`grid h-9 w-9 place-items-center rounded-lg border text-sm ${size === s ? "border-terra bg-terra text-white" : "border-line hover:border-navy"}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-ink2">Size suggestions are estimates — check the full size guide before ordering.</p>
                </Field>
                <a href={`/product/${product.id}`} className="btn btn-primary mt-6 w-full">View product</a>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="mt-5">
      <p className="mb-2 text-sm font-bold text-navy">{label}</p>
      {children}
    </div>
  );
}
