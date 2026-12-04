import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import PageBanner from "../components/common/PageBanner";
import { CATEGORIES } from "../data/categories";

export default function Categories() {
  return (
    <>
      <PageBanner
        eyebrow="Shop by category"
        title="All categories."
        subtitle="From running to formal — find exactly the kind of step you need."
        collage
        trail={[{ label: "Categories" }]}
      />
      <div className="container-x py-12 md:py-16">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((c) => {
            const Icon = Icons[c.icon] || Icons.Footprints;
            return (
              <Link
                key={c.slug}
                to={`/category/${c.slug}`}
                className="group flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-terra/40 hover:shadow-lg"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-ivory text-navy transition-colors group-hover:bg-terra group-hover:text-white">
                  <Icon size={20} strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-navy group-hover:text-terra">{c.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink2">{c.blurb}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
