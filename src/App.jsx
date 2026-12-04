import { Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/common/ScrollToTop";

import Home from "./pages/Home";
import Collection from "./pages/Collection";
import Categories from "./pages/Categories";
import CategoryListing from "./pages/CategoryListing";
import Brands from "./pages/Brands";
import BrandDetails from "./pages/BrandDetails";
import ProductDetails from "./pages/ProductDetails";
import VirtualTryOn from "./pages/VirtualTryOn";
import Customize from "./pages/Customize";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import Search from "./pages/Search";
import OurStory from "./pages/OurStory";
import Account from "./pages/Account";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import Shipping from "./pages/Shipping";
import Returns from "./pages/Returns";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-bg font-body text-ink">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/men" element={<Collection gender="men" />} />
          <Route path="/women" element={<Collection gender="women" />} />
          <Route path="/kids" element={<Collection gender="kids" />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/category/:slug" element={<CategoryListing />} />
          <Route path="/brands" element={<Brands />} />
          <Route path="/brands/:slug" element={<BrandDetails />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/try-on" element={<VirtualTryOn />} />
          <Route path="/customize" element={<Customize />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/search" element={<Search />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/account" element={<Account />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
