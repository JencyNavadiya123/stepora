import PageBanner from "../components/common/PageBanner";
import ProductListing from "../components/products/ProductListing";
import { byGender } from "../data/products";

const COPY = {
  men: { title: "Men's Footwear", subtitle: "Performance, sport and everyday styles engineered for movement.", image: "/banners/mens-shoes.png" },
  women: { title: "Women's Footwear", subtitle: "Light, fast and effortless — made to move with you.", image: "/banners/mens-shoes.png" },
  kids: { title: "Kids' Footwear", subtitle: "Durable, comfortable and built for every adventure.", image: "/banners/mens-shoes.png" },
};

export default function Collection({ gender }) {
  const c = COPY[gender];
  const products = byGender(gender);

  return (
    <>
      <PageBanner
        eyebrow="Collection"
        title={c.title}
        subtitle={c.subtitle}
        image={c.image}
        collage={!c.image}
        trail={[{ label: c.title }]}
      />
      <div className="container-x py-12 md:py-16">
        <ProductListing products={products} />
      </div>
    </>
  );
}
