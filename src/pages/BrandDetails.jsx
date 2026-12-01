import { useParams, Navigate } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import Breadcrumb from "../components/common/Breadcrumb";
import ProductListing from "../components/products/ProductListing";
import { getBrand } from "../data/brands";
import { byBrand } from "../data/products";

export default function BrandDetails() {
  const { slug } = useParams();
  const brand = getBrand(slug);
  if (!brand) return <Navigate to="/brands" replace />;
  const products = byBrand(slug);

  return (
    <>
      {/* Brand banner */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full blur-3xl" style={{ background: `${brand.accent}55` }} />
        <div className="container-x relative py-16 md:py-24">
          <div className="[&_a]:text-white/70 [&_span]:text-white">
            <Breadcrumb trail={[{ label: "Brands", to: "/brands" }, { label: brand.name }]} />
          </div>
          <p className="eyebrow mt-6 !text-champagne">{brand.tagline}</p>
          <h1 className="mt-3 font-heading text-6xl font-extrabold uppercase tracking-wide md:text-8xl">{brand.name}</h1>
          <p className="lead mt-4 max-w-xl !text-white/70">{brand.blurb}</p>
          <a
            href={brand.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent mt-8"
          >
            Visit official site <ExternalLink size={15} />
          </a>
        </div>
      </section>

      <div className="container-x py-12 md:py-16">
        <div className="mb-8 rounded-xl border border-line bg-ivory px-5 py-3 text-xs text-ink2">
          <strong className="text-navy">Demo catalogue:</strong> product styles below are illustrative STEPORA
          sample data, not {brand.name}'s live catalogue. "Visit official site" links to {brand.name}'s homepage.
        </div>
        <ProductListing products={products} showBrandFilter={false} />
      </div>
    </>
  );
}
