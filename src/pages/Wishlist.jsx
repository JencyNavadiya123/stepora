import { Link } from "react-router-dom";
import { Heart, ArrowRight } from "lucide-react";
import Breadcrumb from "../components/common/Breadcrumb";
import ProductGrid from "../components/common/ProductGrid";
import { useWishlist } from "../context/WishlistContext";
import { PRODUCTS } from "../data/products";

export default function Wishlist() {
  const wishlist = useWishlist();
  const items = PRODUCTS.filter((p) => wishlist.ids.includes(p.id));

  return (
    <div className="container-x py-10 md:py-14">
      <Breadcrumb trail={[{ label: "Wishlist" }]} />
      <h1 className="mt-5 font-heading text-3xl sm:text-4xl font-extrabold text-navy">Wishlist</h1>
      <p className="mt-2 text-ink2">{items.length} saved item{items.length === 1 ? "" : "s"}</p>

      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-line bg-white py-20 text-center">
          <Heart size={40} className="mx-auto text-ink2/50" />
          <p className="mt-4 font-heading text-lg font-bold text-navy">No saved items yet</p>
          <p className="mt-1 text-sm text-ink2">Tap the heart on any product to save it here.</p>
          <Link to="/men" className="btn btn-primary mt-6">Browse products <ArrowRight size={16} /></Link>
        </div>
      ) : (
        <div className="mt-8">
          <ProductGrid products={items} />
        </div>
      )}
    </div>
  );
}
