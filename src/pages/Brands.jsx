import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageBanner from "../components/common/PageBanner";
import { BRANDS } from "../data/brands";
import { byBrand } from "../data/products";

export default function Brands() {
  return (
    <>
      <PageBanner
        eyebrow="Our brands"
        title="Ten iconic names."
        subtitle="The world's leading footwear brands, curated in one premium destination."
        image="/banners/mens-shoes.png"
        trail={[{ label: "Brands" }]}
      />
      <section className="bg-ivory">
      <div className="container-x py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BRANDS.map((b) => (
            <Link
              key={b.slug}
              to={`/brands/${b.slug}`}
              className="group flex flex-col justify-between rounded-3xl border border-line bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-heading text-2xl font-extrabold uppercase tracking-wide text-navy group-hover:text-terra">
                    {b.name}
                  </span>
                  <ArrowUpRight size={20} className="text-ink2 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-terra" />
                </div>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-terra">{b.tagline}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink2">{b.blurb}</p>
              </div>
              <p className="mt-6 text-xs font-medium text-ink2">{byBrand(b.slug).length} styles available</p>
            </Link>
          ))}
        </div>
      </div>
      </section>
    </>
  );
}
