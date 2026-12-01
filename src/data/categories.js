// Shoe categories (Shop by Category). Icons are lucide-react names resolved in UI.

export const CATEGORIES = [
  { slug: "running", name: "Running Shoes", icon: "Footprints", blurb: "Lightweight speed and energy return for every mile." },
  { slug: "casual-sneakers", name: "Casual Sneakers", icon: "Sparkles", blurb: "Everyday style that goes with everything." },
  { slug: "sports", name: "Sports Shoes", icon: "Zap", blurb: "Built for performance across every sport." },
  { slug: "walking", name: "Walking Shoes", icon: "Wind", blurb: "All-day cushioning for comfortable miles." },
  { slug: "basketball", name: "Basketball Shoes", icon: "Target", blurb: "Grip, support and court-ready response." },
  { slug: "football", name: "Football Shoes", icon: "Goal", blurb: "Traction and control for the pitch." },
  { slug: "training", name: "Training Shoes", icon: "Dumbbell", blurb: "Stable, versatile shoes for the gym floor." },
  { slug: "gym", name: "Gym Shoes", icon: "Activity", blurb: "Flexible support for high-intensity sessions." },
  { slug: "formal", name: "Formal Shoes", icon: "Briefcase", blurb: "Refined footwear for sharp occasions." },
  { slug: "lifestyle", name: "Lifestyle Sneakers", icon: "Star", blurb: "Statement silhouettes for modern wardrobes." },
  { slug: "high-top", name: "High-Top Sneakers", icon: "ArrowUp", blurb: "Elevated ankle support with bold style." },
  { slug: "low-top", name: "Low-Top Sneakers", icon: "Minus", blurb: "Clean, versatile low-profile classics." },
  { slug: "slip-on", name: "Slip-On Shoes", icon: "MoveRight", blurb: "Effortless on-off everyday ease." },
  { slug: "sandals", name: "Sandals", icon: "Sun", blurb: "Breathable comfort for warm days." },
  { slug: "school", name: "School Shoes", icon: "GraduationCap", blurb: "Durable, comfortable shoes for school days." },
  { slug: "hiking", name: "Hiking Shoes", icon: "Mountain", blurb: "Rugged grip for the trail and beyond." },
  { slug: "tennis", name: "Tennis Shoes", icon: "Circle", blurb: "Lateral stability for the baseline." },
  { slug: "comfort", name: "Everyday Comfort", icon: "Heart", blurb: "Soft, supportive shoes for all-day wear." },
];

export const getCategory = (slug) => CATEGORIES.find((c) => c.slug === slug);
