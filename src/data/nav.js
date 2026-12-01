// Shared navigation config — consumed by Header, MegaMenu and MobileMenu
// so navigation is never duplicated across components.

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Men", to: "/men" },
  { label: "Women", to: "/women" },
  { label: "Kids", to: "/kids" },
  { label: "Brands", to: "/brands" },
  { label: "Our Story", to: "/our-story" },
];

export const MEGA = {
  Men: {
    columns: [
      { title: "Featured", links: ["Running", "Sports", "Casual", "Sneakers"] },
      { title: "More", links: ["Formal", "Training", "Walking", "Basketball"] },
    ],
    feature: { kicker: "Pro Series", title: "Engineered for the long run.", cta: "Shop Men" },
  },
  Women: {
    columns: [
      { title: "Featured", links: ["Running", "Casual Sneakers", "Lifestyle", "Sports"] },
      { title: "More", links: ["Walking", "Training", "Fashion Sneakers", "Everyday Comfort"] },
    ],
    feature: { kicker: "Move Series", title: "Light, fast, effortless.", cta: "Shop Women" },
  },
  Kids: {
    columns: [
      { title: "Featured", links: ["Boys Shoes", "Girls Shoes", "School Shoes", "Sports Shoes"] },
      { title: "More", links: ["Running Shoes", "Casual Sneakers", "Everyday Shoes"] },
    ],
    feature: { kicker: "Next Gen", title: "Built for every adventure.", cta: "Shop Kids" },
  },
};
