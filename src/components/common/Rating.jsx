import { Star } from "lucide-react";

export default function Rating({ value = 0, reviews, size = 13, className = "" }) {
  const full = Math.round(value);
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <div className="flex items-center gap-0.5 text-terra">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={size} fill={i < full ? "currentColor" : "none"} strokeWidth={i < full ? 0 : 1.5} className={i < full ? "" : "text-ink2/40"} />
        ))}
      </div>
      <span className="text-xs font-medium text-ink2">
        {value.toFixed(1)}
        {reviews != null && <span className="text-ink2/70"> ({reviews})</span>}
      </span>
    </div>
  );
}
