import { useParams, Navigate } from "react-router-dom";
import PageBanner from "../components/common/PageBanner";
import ProductListing from "../components/products/ProductListing";
import { getCategory } from "../data/categories";
import { byCategory } from "../data/products";

export default function CategoryListing() {
  const { slug } = useParams();
  const cat = getCategory(slug);
  if (!cat) return <Navigate to="/categories" replace />;
  const products = byCategory(slug);

  return (
    <>
      <PageBanner
        eyebrow="Category"
        title={cat.name}
        subtitle={cat.blurb}
        collage
        trail={[{ label: "Categories", to: "/categories" }, { label: cat.name }]}
      />
      <div className="container-x py-12 md:py-16">
        <ProductListing products={products} />
      </div>
    </>
  );
}
