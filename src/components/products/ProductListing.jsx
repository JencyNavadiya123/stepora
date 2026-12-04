import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import ProductGrid from "../common/ProductGrid";
import { BRANDS } from "../../data/brands";
import { inr } from "../../utils/format";

const PRICE_MAX = 16000;

const SORTS = {
  featured: "Featured",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  newest: "Newest",
  popular: "Most Popular",
};

export default function ProductListing({ products, showBrandFilter = true }) {
  const [sort, setSort] = useState("featured");
  const [brandSel, setBrandSel] = useState([]);
  const [colorSel, setColorSel] = useState([]);
  const [sizeSel, setSizeSel] = useState([]);
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX);
  const [visible, setVisible] = useState(12);
  const [open, setOpen] = useState(false);

  const allColors = useMemo(() => {
    const m = new Map();
    products.forEach((p) => p.colors.forEach((c) => m.set(c.name, c.hex)));
    return [...m.entries()];
  }, [products]);
  const allSizes = useMemo(
    () => [...new Set(products.flatMap((p) => p.sizes))].sort((a, b) => a - b),
    [products]
  );
  const brandsHere = useMemo(() => {
    const s = new Set(products.map((p) => p.brand));
    return BRANDS.filter((b) => s.has(b.slug));
  }, [products]);

  const toggle = (arr, setArr, v) =>
    setArr(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const filtered = useMemo(() => {
    let out = products.filter((p) => {
      if (brandSel.length && !brandSel.includes(p.brand)) return false;
      if (colorSel.length && !p.colors.some((c) => colorSel.includes(c.name))) return false;
      if (sizeSel.length && !p.sizes.some((s) => sizeSel.includes(s))) return false;
      if (p.price > maxPrice) return false;
      return true;
    });
    if (sort === "price-asc") out = [...out].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") out = [...out].sort((a, b) => b.price - a.price);
    if (sort === "newest") out = [...out].sort((a, b) => (b.badge === "New") - (a.badge === "New"));
    if (sort === "popular") out = [...out].sort((a, b) => b.reviews - a.reviews);
    return out;
  }, [products, brandSel, colorSel, sizeSel, maxPrice, sort]);

  const clearAll = () => {
    setBrandSel([]);
    setColorSel([]);
    setSizeSel([]);
    setMaxPrice(PRICE_MAX);
  };

  const FilterPanel = (
    <div className="space-y-8">
      {showBrandFilter && brandsHere.length > 1 && (
        <FilterBlock title="Brand">
          <div className="space-y-2.5">
            {brandsHere.map((b) => (
              <label key={b.slug} className="flex cursor-pointer items-center gap-2.5 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={brandSel.includes(b.slug)}
                  onChange={() => toggle(brandSel, setBrandSel, b.slug)}
                  className="h-4 w-4 accent-terra"
                />
                {b.name}
              </label>
            ))}
          </div>
        </FilterBlock>
      )}

      <FilterBlock title="Color">
        <div className="flex flex-wrap gap-2.5">
          {allColors.map(([name, hex]) => (
            <button
              key={name}
              title={name}
              onClick={() => toggle(colorSel, setColorSel, name)}
              className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-110 ${colorSel.includes(name) ? "border-terra" : "border-line"}`}
              style={{ background: hex }}
            />
          ))}
        </div>
      </FilterBlock>

      <FilterBlock title="Size">
        <div className="flex flex-wrap gap-2">
          {allSizes.map((s) => (
            <button
              key={s}
              onClick={() => toggle(sizeSel, setSizeSel, s)}
              className={`grid h-9 w-9 place-items-center rounded-lg border text-sm transition-colors ${sizeSel.includes(s) ? "border-terra bg-terra text-white" : "border-line text-ink hover:border-navy"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterBlock>

      <FilterBlock title={`Max price: ${inr(maxPrice)}`}>
        <input
          type="range"
          min={2000}
          max={PRICE_MAX}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(+e.target.value)}
          className="w-full accent-terra"
        />
      </FilterBlock>

      <button onClick={clearAll} className="text-sm font-semibold text-terra hover:underline">
        Clear all filters
      </button>
    </div>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Desktop sidebar */}
      <aside className="hidden lg:col-span-3 lg:block">
        <div className="sticky top-28">{FilterPanel}</div>
      </aside>

      {/* Content */}
      <div className="min-w-0 lg:col-span-9">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-ink2">
            <span className="font-semibold text-navy">{filtered.length}</span> products
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium lg:hidden"
            >
              <SlidersHorizontal size={15} /> Filters
            </button>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink outline-none focus:border-terra"
            >
              {Object.entries(SORTS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
        </div>

        <ProductGrid products={filtered.slice(0, visible)} cols="3" />

        {visible < filtered.length && (
          <div className="mt-12 text-center">
            <button onClick={() => setVisible((v) => v + 9)} className="btn btn-primary">
              Load more
            </button>
          </div>
        )}
      </div>

      {/* Mobile filter drawer */}
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 bg-navy/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-sm overflow-y-auto bg-bg p-6">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold">Filters</h3>
              <button onClick={() => setOpen(false)}><X size={22} /></button>
            </div>
            {FilterPanel}
            <div className="mt-8 flex gap-3">
              <button
                onClick={clearAll}
                className="btn btn-ghost flex-1"
              >
                Clear all
              </button>
              <button onClick={() => setOpen(false)} className="btn btn-accent flex-1">
                Show {filtered.length}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterBlock({ title, children }) {
  return (
    <div>
      <h4 className="mb-3.5 font-heading text-sm font-bold uppercase tracking-wider text-navy">{title}</h4>
      {children}
    </div>
  );
}
