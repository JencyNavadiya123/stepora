// DEMO CATALOGUE — fully data-driven.
//
// Every product lives in ./products.json (one object per product with all of its
// fields: name, brand, gender, price, colors, images, sizes, etc.). To add, edit
// or remove a product, change ONLY that JSON file — no code changes needed.
//
// How to add a product:
//   1. Drop its studio image(s) into /public/products (e.g. d37.png).
//   2. (Kids only, for Virtual Try-On) drop a worn-on-a-child image into
//      /public/worn with the SAME filename (e.g. /worn/d37.png).
//   3. Add an object to products.json. Minimum fields:
//        {
//          "id": "nike-37",            // must be unique
//          "name": "Aero 5",
//          "brand": "nike",            // slug from brands.js
//          "brandName": "Nike",
//          "officialUrl": "https://www.nike.com/in/",
//          "category": "running",
//          "gender": "men",            // "men" | "women" | "kids"
//          "price": 7999,
//          "originalPrice": null,       // or a number to show a strike-through
//          "rating": 4.5,
//          "reviews": 220,
//          "badge": "New",             // or null / "Sale" / "Trending" / "Bestseller"
//          "image": "/products/d37.png",
//          "colors": [{ "name": "Aero Blue", "hex": "#2f5bd0",
//                       "img": "/products/d37.png", "imgs": ["/products/d37.png"] }],
//          "sizes": [6, 7, 8, 9, 10, 11, 12],
//          "material": "Breathable mesh + responsive foam",
//          "features": ["Lightweight foam midsole", "Breathable engineered upper"],
//          "description": "…"
//        }
//
// Nothing else references the old generator — the catalogue is whatever
// products.json contains.

import data from "./products.json";

export const PRODUCTS = data;

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const byBrand = (slug) => PRODUCTS.filter((p) => p.brand === slug);
export const byCategory = (slug) => PRODUCTS.filter((p) => p.category === slug);
export const byGender = (g) => PRODUCTS.filter((p) => p.gender === g);
export const trending = () => PRODUCTS.filter((p) => p.badge === "Trending" || p.rating >= 4.6).slice(0, 8);
export const newArrivals = () => PRODUCTS.filter((p) => p.badge === "New").slice(0, 8);
export const bestSellers = () => [...PRODUCTS].sort((a, b) => b.reviews - a.reviews).slice(0, 8);
export const onSale = () => PRODUCTS.filter((p) => p.originalPrice).slice(0, 8);

// Distinct category and brand slugs actually present in the catalogue — useful
// for building filter menus dynamically instead of hardcoding lists.
export const categories = () => [...new Set(PRODUCTS.map((p) => p.category))];
export const brandSlugs = () => [...new Set(PRODUCTS.map((p) => p.brand))];
