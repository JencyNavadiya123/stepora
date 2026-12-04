import ProductCard from "./ProductCard";

export default function ProductGrid({ products, cols = "4" }) {
  // Mobile 2-up → tablet 3-up → laptop 4-up → desktop 5-up (default),
  // so the full 5-column grid shows on normal desktops, not only ultra-wide.
  const colClass =
    cols === "3"
      ? // Listing pages: 1 card (≤480px) → 2 (mobile/tablet) → 3 (laptop ≥1024) → 4 (desktop ≥1280)
        "grid-cols-1 min-[481px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      : cols === "solo"
      ? // 1-up on small phones (≤375px) → 2 → 3 → 4 → 5
        "grid-cols-1 min-[376px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
      : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5";

  if (!products.length) {
    return (
      <div className="rounded-2xl border border-line bg-white py-20 text-center">
        <p className="font-heading text-lg font-bold text-navy">No products found</p>
        <p className="mt-1 text-sm text-ink2">Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className={`grid gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-9 ${colClass}`}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
