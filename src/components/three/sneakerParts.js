// Maps the Seam_XVIII_OG.glb mesh/node names to logical shoe components, each
// with the material + properties confirmed by the model's own named materials.
// A new model can ship its own version of this map — nothing else hardcodes parts.
//
// explode = direction & distance (in model-local units, as a fraction of the
// model height) each component travels in the exploded view.

export const COMPONENTS = {
  laces: {
    label: "Laces & Eyelets",
    material: "Polyester lace · gold eyelets",
    properties: ["Secure, adjustable fit", "Abrasion resistant", "Reinforced eyelets"],
    fn: "Fastens the upper to lock the foot in place.",
    explode: [0, 1.0, 0.05],
    accent: "#e4c06a",
  },
  tongue: {
    label: "Tongue",
    material: "Padded textile",
    properties: ["Cushioned instep", "Breathable", "Protects the laces zone"],
    fn: "Pads the top of the foot under the laces.",
    explode: [0, 0.58, 0.18],
    accent: "#d97745",
  },
  collar: {
    label: "Collar padding",
    material: "Soft foam + textile lining",
    properties: ["Ankle comfort", "Soft fit", "Holds the heel"],
    fn: "Cushions the ankle opening for a locked-in feel.",
    explode: [0, 0.66, -0.12],
    accent: "#c98b6b",
  },
  upper: {
    label: "Upper",
    material: "Leather + engineered panels",
    properties: ["Lightweight support", "Structured fit", "Durable overlays"],
    fn: "Wraps and supports the foot; the shoe's main shell.",
    explode: [0, 0.2, 0],
    accent: "#d97745",
  },
  stitching: {
    label: "Stitching & overlays",
    material: "Polyester thread · synthetic trim",
    properties: ["Structural reinforcement", "Durability", "Design detailing"],
    fn: "Binds panels together and reinforces stress points.",
    explode: [0, 0.3, 0.02],
    accent: "#8fae7e",
  },
  heel: {
    label: "Heel counter",
    material: "Reinforced heel print / TPU-style",
    properties: ["Rearfoot stability", "Shape retention", "Structural support"],
    fn: "Stiffens the rear to stabilise the heel.",
    explode: [0, 0.12, -0.72],
    accent: "#6f93c4",
  },
  midsole: {
    label: "Midsole",
    material: "EVA-style cushioning foam",
    properties: ["Shock absorption", "Lightweight", "Energy return"],
    fn: "Cushions impact and returns energy with each step.",
    explode: [0, -0.42, 0],
    accent: "#e8e5df",
  },
  outsole: {
    label: "Outsole",
    material: "Gum rubber tread",
    properties: ["High grip", "Abrasion resistant", "Flexible traction"],
    fn: "Meets the ground — grip, traction and protection.",
    explode: [0, -0.95, 0],
    accent: "#b98a5e",
  },
};

// Order used for the control-panel / legend (top of shoe → ground).
export const COMPONENT_ORDER = [
  "laces", "tongue", "collar", "upper", "stitching", "heel", "midsole", "outsole",
];

// Resolve a mesh/node name to a component key. Specific checks first.
export function componentOf(name = "") {
  const n = name.toLowerCase();
  if (n.includes("lace") || n.includes("eyelet") || n.includes("hole") || n.includes("gold")) return "laces";
  if (n.includes("tongue")) return "tongue";
  if (n.includes("collar")) return "collar";
  if (n.includes("midsole")) return "midsole";
  if (n.includes("outsole") || n.includes("gum") || n.includes("tread")) return "outsole";
  if (n.includes("heel")) return "heel";
  if (n.includes("stitch") || n.includes("seam")) return "stitching";
  return "upper"; // upper, prints, everything else
}

export const CAMERA_VIEWS = {
  front: [0, 0.1, 5.4],
  side: [5.2, 0.2, 0.3],
  top: [0.1, 5.2, 0.4],
  bottom: [0.1, -5.0, 0.6],
  angle: [3.6, 1.6, 3.8],
};
