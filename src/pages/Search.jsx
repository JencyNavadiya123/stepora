import { useState, useMemo } from "react";
import { Search as SearchIcon } from "lucide-react";
import Breadcrumb from "../components/common/Breadcrumb";
import ProductGrid from "../components/common/ProductGrid";
import { PRODUCTS } from "../data/products";

const POPULAR = ["Running", "Navy", "Sale", "Velocity", "Kids"];

export default function Search() {
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    return PRODUCTS.filter((p) =>
      [p.name, p.brandName, p.category, p.gender, p.badge, ...p.colors.map((c) => c.name)]
        .join(" ")
        .toLowerCase()
        .includes(t)
    );
  }, [q]);

  return (
    <div className="container-x py-10 md:py-14">
      <Breadcrumb trail={[{ label: "Search" }]} />
      <h1 className="mt-5 font-heading text-3xl sm:text-4xl font-extrabold text-navy">Search</h1>

      <div className="relative mt-6 max-w-xl">
        <SearchIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink2" />
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search for shoes, brands, colors…"
          className="h-13 w-full rounded-full border border-line bg-white py-3.5 pl-11 pr-5 text-sm outline-none focus:border-terra"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs text-ink2">Popular:</span>
        {POPULAR.map((p) => (
          <button key={p} onClick={() => setQ(p)} className="rounded-full border border-line bg-white px-3 py-1 text-xs text-ink2 transition-colors hover:border-terra hover:text-terra">
            {p}
          </button>
        ))}
      </div>

      <div className="mt-10">
        {q.trim() ? (
          <>
            <p className="mb-6 text-sm text-ink2"><span className="font-semibold text-navy">{results.length}</span> result{results.length === 1 ? "" : "s"} for "{q}"</p>
            <ProductGrid products={results} />
          </>
        ) : (
          <p className="text-ink2">Start typing to search the STEPORA collection.</p>
        )}
      </div>
    </div>
  );
}
