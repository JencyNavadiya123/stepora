import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import { CATEGORIES } from "../../data/categories";

export default function ShoeTypes() {
  const show = CATEGORIES.slice(0, 12);
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {show.map((c) => {
        const Icon = Icons[c.icon] || Icons.Footprints;
        return (
          <Link
            key={c.slug}
            to={`/category/${c.slug}`}
            className="group flex flex-col items-center gap-3 rounded-2xl border border-line bg-white px-4 py-6 text-center transition-all hover:-translate-y-1 hover:border-terra/40 hover:shadow-lg"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-ivory text-navy transition-colors group-hover:bg-terra group-hover:text-white">
              <Icon size={20} strokeWidth={1.7} />
            </span>
            <span className="text-xs font-semibold text-navy">{c.name}</span>
          </Link>
        );
      })}
    </div>
  );
}
