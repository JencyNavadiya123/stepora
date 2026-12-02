import ProductCard from "./ProductCard";

export default function ProductGrid({ products, cols = "4" }) {
  const colClass =
    cols === "3"
      ? "grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4"
      : "grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5";

  if (!products.length) {
    return (
      <div className="rounded-2xl border border-line bg-white py-20 text-center">
        <p className="font-heading text-lg font-bold text-navy">No products found</p>
        <p className="mt-1 text-sm text-ink2">Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className={`grid gap-x-5 gap-y-9 ${colClass}`}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
