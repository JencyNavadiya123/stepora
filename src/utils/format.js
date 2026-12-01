// Indian Rupee formatting with Indian digit grouping (e.g. ₹1,29,999).
export const inr = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

// Free-shipping threshold (INR).
export const FREE_SHIPPING_OVER = 4999;
export const SHIPPING_FEE = 199;
