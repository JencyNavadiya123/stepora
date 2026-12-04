import { Link } from "react-router-dom";
import { BRANDS } from "../../data/brands";

export default function FeaturedBrands() {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-5">
      {BRANDS.map((b) => (
        <Link
          key={b.slug}
          to={`/brands/${b.slug}`}
          className="group flex h-20 items-center justify-center rounded-2xl border border-line bg-white px-2 text-center transition-all hover:-translate-y-1 hover:border-navy hover:shadow-lg sm:h-24"
        >
          <span className="font-heading text-base font-extrabold uppercase leading-tight tracking-wider text-navy transition-colors group-hover:text-terra sm:text-lg">
            {b.name}
          </span>
        </Link>
      ))}
    </div>
  );
}
