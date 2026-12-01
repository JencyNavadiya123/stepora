// DEMO CATALOGUE — illustrative sample data with made-up model names. Every
// product uses a DISTINCT unbranded shoe image (no repeats, no real-brand marks).
// Prices/ratings are not real; "Visit official site" links go to brand homepages.

import { BRANDS } from "./brands";

// Multi-angle set for the original hero designs; single image for the rest.
const ANG = (n) => [`/products/p${n}.png`, `/products/p${n}-b.png`, `/products/p${n}-t.png`];

// The pool of distinct designs. gender "kids" designs are only used for kids.
const DESIGNS = [
  { name: "Midnight Navy", hex: "#1f2a44", gender: "adult", imgs: ANG(2) },
  { name: "Terracotta Cream", hex: "#d9a07a", gender: "adult", imgs: ANG(3) },
  { name: "Pure White", hex: "#f2f1ee", gender: "adult", imgs: ANG(4) },
  { name: "Graphite", hex: "#3a3d44", gender: "adult", imgs: ANG(5) },
  { name: "Cobalt", hex: "#2f5bd0", gender: "adult", imgs: ANG(6) },
  { name: "Crimson", hex: "#b5323a", gender: "adult", imgs: ANG(7) },
  { name: "Teal", hex: "#2f8f8a", gender: "adult", imgs: ANG(8) },
  { name: "Jet Black", hex: "#1a1a1a", gender: "adult", imgs: ANG(9) },
  { name: "Olive Sand", hex: "#6b6a3a", gender: "adult", imgs: ANG(10) },
  { name: "Stone Grey", hex: "#9b9790", gender: "adult", imgs: ["/products/d1.png"] },
  { name: "Onyx", hex: "#151515", gender: "adult", imgs: ["/products/d2.png"] },
  { name: "Burgundy", hex: "#6e2b36", gender: "adult", imgs: ["/products/d3.png"] },
  { name: "Ivory Canvas", hex: "#efece4", gender: "adult", imgs: ["/products/d4.png"] },
  { name: "Forest Trail", hex: "#3f6b43", gender: "adult", imgs: ["/products/d5.png"] },
  { name: "Court Navy", hex: "#26324f", gender: "adult", imgs: ["/products/d6.png"] },
  { name: "Charcoal Knit", hex: "#40434a", gender: "adult", imgs: ["/products/d7.png"] },
  { name: "Heather Grey", hex: "#a9a6a0", gender: "adult", imgs: ["/products/d8.png"] },
  { name: "Cream Tan", hex: "#cdb79a", gender: "adult", imgs: ["/products/d9.png"] },
  { name: "Desert Sand", hex: "#cdbb9a", gender: "adult", imgs: ["/products/d10.png"] },
  { name: "Volt Blue", hex: "#2f5bd0", gender: "adult", imgs: ["/products/d11.png"] },
  { name: "Gum Black", hex: "#2a2a2a", gender: "adult", imgs: ["/products/d12.png"] },
  { name: "Cognac", hex: "#8a5a33", gender: "adult", imgs: ["/products/d18.png"] },
  // Kids designs
  { name: "Rocket Red", hex: "#d23b36", gender: "kids", imgs: ["/products/d13.png"] },
  { name: "Sky Blue", hex: "#5aa6e0", gender: "kids", imgs: ["/products/d14.png"] },
  { name: "Blossom Pink", hex: "#e08bb0", gender: "kids", imgs: ["/products/d15.png"] },
  { name: "Sunny Yellow", hex: "#e0c04f", gender: "kids", imgs: ["/products/d16.png"] },
  { name: "Meadow Green", hex: "#3f7a4f", gender: "kids", imgs: ["/products/d17.png"] },
];

const MODELS = [
  "Velocity", "Cloud Strider", "Aero Pulse", "Terra Trail", "Momentum", "Horizon",
  "Flux Knit", "Apex", "Drift", "Everstep", "Glide Pro", "Ridge", "Cadence", "Stratus",
  "Vantage", "Kinetic", "Nimbus", "Trailblaze", "Court Classic", "Meridian", "Zephyr",
  "Pacer", "Summit", "Breeze", "Rove", "Dash", "Astra",
];
const CATS = [
  "running", "casual-sneakers", "sports", "walking", "basketball", "training",
  "lifestyle", "high-top", "low-top", "hiking", "tennis", "comfort", "gym", "school", "slip-on",
];
const BADGES = [null, "New", "Trending", "Bestseller"];
const MATERIALS = ["Engineered knit + rubber outsole", "Premium suede + EVA foam", "Breathable mesh + responsive foam", "Full-grain leather + rubber"];
const FEATURE_POOL = [
  "Responsive energy-return cushioning",
  "Breathable engineered upper",
  "Durable high-traction outsole",
  "Lightweight foam midsole",
  "Padded collar for lock-in comfort",
  "Reinforced heel support",
];

function seeded(i, mod) {
  const x = Math.sin(i * 99.13 + 7.7) * 10000;
  return Math.floor((x - Math.floor(x)) * mod);
}

function build() {
  let adultCount = 0;
  return DESIGNS.map((d, idx) => {
    const i = idx + 1;
    const gender = d.gender === "kids" ? "kids" : (adultCount++ % 2 === 0 ? "men" : "women");
    const brand = BRANDS[idx % BRANDS.length];
    const model = MODELS[idx % MODELS.length];
    const name = `${model} ${(seeded(i * 3, 9) + 1)}`;
    const category = gender === "kids"
      ? ["running", "casual-sneakers", "sports", "school", "comfort"][seeded(i * 5, 5)]
      : CATS[seeded(i * 5, CATS.length)];
    const price = 2999 + seeded(i * 17, 13) * 1000;
    const onSale = seeded(i * 19, 3) === 0;
    const originalPrice = onSale ? price + 1000 + seeded(i, 4) * 500 : null;
    const rating = (38 + seeded(i * 23, 12)) / 10;
    const reviews = 40 + seeded(i * 29, 1200);
    const badge = onSale ? "Sale" : BADGES[seeded(i * 31, BADGES.length)];
    const sizes = gender === "kids" ? [1, 2, 3, 4, 5, 6] : [6, 7, 8, 9, 10, 11, 12];
    const colors = [{ name: d.name, hex: d.hex, img: d.imgs[0], imgs: d.imgs }];
    const features = [FEATURE_POOL[seeded(i, 6)], FEATURE_POOL[(seeded(i, 6) + 2) % 6], FEATURE_POOL[(seeded(i, 6) + 4) % 6]];
    return {
      id: `${brand.slug}-${i}`,
      name,
      brand: brand.slug,
      brandName: brand.name,
      officialUrl: brand.url,
      category,
      gender,
      price,
      originalPrice,
      rating,
      reviews,
      badge,
      image: d.imgs[0],
      colors,
      sizes,
      material: MATERIALS[seeded(i, MATERIALS.length)],
      features,
      description:
        `The ${name} blends premium materials with everyday performance. ` +
        `Engineered for ${category.replace("-", " ")}, it delivers a balanced ride, ` +
        `secure fit and all-day comfort — part of the STEPORA demo collection.`,
    };
  });
}

export const PRODUCTS = build();

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const byBrand = (slug) => PRODUCTS.filter((p) => p.brand === slug);
export const byCategory = (slug) => PRODUCTS.filter((p) => p.category === slug);
export const byGender = (g) => PRODUCTS.filter((p) => p.gender === g);
export const trending = () => PRODUCTS.filter((p) => p.badge === "Trending" || p.rating >= 4.6).slice(0, 8);
export const newArrivals = () => PRODUCTS.filter((p) => p.badge === "New").slice(0, 8);
export const bestSellers = () => [...PRODUCTS].sort((a, b) => b.reviews - a.reviews).slice(0, 8);
export const onSale = () => PRODUCTS.filter((p) => p.originalPrice).slice(0, 8);
