import Hero from "../components/home/Hero";
import Section from "../components/common/Section";
import SectionHeading from "../components/common/SectionHeading";
import ProductGrid from "../components/common/ProductGrid";
import CategoryShowcase from "../components/home/CategoryShowcase";
import ShoeTypes from "../components/home/ShoeTypes";
import FeaturedBrands from "../components/home/FeaturedBrands";
import TryOnPromo from "../components/home/TryOnPromo";
import Reviews from "../components/home/Reviews";
import StoryPreview from "../components/home/StoryPreview";
import LifestyleGallery from "../components/home/LifestyleGallery";
import { trending, newArrivals, bestSellers } from "../data/products";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Shop by collection (Men/Women/Kids) */}
      <Section tone="bg">
        <SectionHeading eyebrow="Shop by collection" title="Find your fit." subtitle="Curated ranges for every mover." />
        <CategoryShowcase />
      </Section>

      {/* Trending */}
      <Section tone="white">
        <SectionHeading eyebrow="Hot right now" title="Trending sneakers." link="/men" />
        <ProductGrid products={trending()} cols="solo" />
      </Section>

      {/* Explore by shoe type */}
      <Section tone="bg">
        <SectionHeading eyebrow="Explore by type" title="Every kind of step." link="/categories" linkLabel="All categories" />
        <ShoeTypes />
      </Section>

      {/* New arrivals */}
      <Section tone="white">
        <SectionHeading eyebrow="Fresh drops" title="New arrivals." link="/women" />
        <ProductGrid products={newArrivals().length ? newArrivals() : trending()} cols="solo" />
      </Section>

      {/* Featured brands */}
      <Section tone="ivory">
        <SectionHeading eyebrow="World-class" title="Featured brands." subtitle="Ten of the world's leading footwear names, all in one place." link="/brands" />
        <FeaturedBrands />
      </Section>

      {/* Try-on promo */}
      <Section tone="bg">
        <TryOnPromo />
      </Section>

      {/* Best sellers */}
      <Section tone="white">
        <SectionHeading eyebrow="Loved by many" title="Best sellers." link="/men" />
        <ProductGrid products={bestSellers()} cols="solo" />
      </Section>

      {/* Performance meets comfort */}
      <Section tone="ivory">
        <StoryPreview />
      </Section>

      {/* Reviews */}
      <Section tone="bg">
        <SectionHeading eyebrow="Customer love" title="Rated 4.9 by movers." align="center" />
        <Reviews />
      </Section>

      {/* Lifestyle / instagram gallery */}
      <Section tone="white">
        <SectionHeading eyebrow="@stepora" title="Join the movement." subtitle="Tag #StepIntoStepora to be featured." align="center" />
        <LifestyleGallery />
      </Section>
    </>
  );
}
