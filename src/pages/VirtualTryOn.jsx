import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Info } from "lucide-react";
import Breadcrumb from "../components/common/Breadcrumb";
import { byGender, getProduct } from "../data/products";
import { BRANDS } from "../data/brands";

const GENDERS = ["men", "women", "kids"];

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

  const pool = byGender(gender).filter((p) => brand === "all" || p.brand === brand);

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
          <p className="eyebrow text-terra">Innovation</p>
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-navy">Virtual Try-On</h1>
        </div>
        <p className="max-w-md text-sm text-ink2">
          See how any pair looks worn on a model. Pick an audience and a style to preview it on the foot.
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
        {/* Worn preview */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-line bg-gradient-to-b from-[#eef0f1] to-[#e3e5e7]">
            {stageSrc && (
              <img
                key={stageSrc}
                src={stageSrc}
                alt={product ? `${product.brandName} ${product.name} ${showingWorn ? "worn" : "preview"}` : "Try-on preview"}
                onError={() => setImgOk(false)}
                className={showingWorn ? "h-full w-full object-cover" : "h-full w-full object-contain p-8 md:p-12"}
              />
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

            <Field label="Choose a style">
              <div className="grid max-h-72 grid-cols-3 gap-2 overflow-y-auto pr-1">
                {pool.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setProduct(p)}
                    className={`overflow-hidden rounded-lg border-2 bg-bg p-1 transition-colors ${product?.id === p.id ? "border-terra" : "border-line hover:border-navy"}`}
                    title={p.name}
                  >
                    <img src={p.image} alt={p.name} className="aspect-square w-full object-contain" />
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
