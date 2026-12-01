import { Link } from "react-router-dom";
import { BRANDS } from "../../data/brands";

export default function FeaturedBrands() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {BRANDS.map((b) => (
        <Link
          key={b.slug}
          to={`/brands/${b.slug}`}
          className="group flex h-24 items-center justify-center rounded-2xl border border-line bg-white transition-all hover:-translate-y-1 hover:border-navy hover:shadow-lg"
        >
          <span className="font-heading text-lg font-extrabold uppercase tracking-wider text-navy transition-colors group-hover:text-terra">
            {b.name}
          </span>
        </Link>
      ))}
    </div>
  );
}
