// Real brand names link to their official sites. All product data in this app is
// a DEMO catalogue (made-up model names) — see products.js. No brand logos or
// copyrighted product photos are used.

export const BRANDS = [
  { slug: "nike", name: "Nike", tagline: "Just Do It", url: "https://www.nike.com/in/", accent: "#111827", blurb: "Innovation-led performance footwear trusted by athletes worldwide." },
  { slug: "adidas", name: "Adidas", tagline: "Impossible Is Nothing", url: "https://www.adidas.co.in/", accent: "#1d4ed8", blurb: "Iconic three-stripe design meets modern sport technology." },
  { slug: "puma", name: "Puma", tagline: "Forever Faster", url: "https://in.puma.com/", accent: "#b91c1c", blurb: "Fast, bold and expressive footwear for sport and street." },
  { slug: "new-balance", name: "New Balance", tagline: "Fearlessly Independent", url: "https://www.newbalance.com/", accent: "#b91c1c", blurb: "Craftsmanship and comfort in timeless running silhouettes." },
  { slug: "asics", name: "ASICS", tagline: "Sound Mind, Sound Body", url: "https://www.asics.com/in/en-in/", accent: "#1e3a8a", blurb: "Engineered gel cushioning for serious runners." },
  { slug: "skechers", name: "Skechers", tagline: "Comfort Technologies", url: "https://www.skechers.in/", accent: "#1f2937", blurb: "All-day comfort and relaxed everyday styles." },
  { slug: "reebok", name: "Reebok", tagline: "Be More Human", url: "https://reebok.abfrl.in/", accent: "#111827", blurb: "Training heritage with a fitness-first mindset." },
  { slug: "converse", name: "Converse", tagline: "Shapes Never Made", url: "https://converse.in/", accent: "#111827", blurb: "The original canvas sneaker — a cultural icon." },
  { slug: "vans", name: "Vans", tagline: "Off The Wall", url: "https://www.vans.com/", accent: "#111827", blurb: "Skate-born style built for self-expression." },
  { slug: "fila", name: "FILA", tagline: "Italian Sport Heritage", url: "https://www.fila.com/", accent: "#1e3a8a", blurb: "Retro sport aesthetics with a premium edge." },
];

export const getBrand = (slug) => BRANDS.find((b) => b.slug === slug);
