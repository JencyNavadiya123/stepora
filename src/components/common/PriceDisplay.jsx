import { inr } from "../../utils/format";

export default function PriceDisplay({ price, originalPrice, className = "" }) {
  return (
    <div className={`flex items-baseline gap-2 ${className}`}>
      <span className="font-heading text-base font-bold text-navy">{inr(price)}</span>
      {originalPrice && (
        <span className="text-sm text-ink2 line-through">{inr(originalPrice)}</span>
      )}
      {originalPrice && (
        <span className="rounded bg-terra/10 px-1.5 py-0.5 text-[0.62rem] font-bold text-terra">
          -{Math.round((1 - price / originalPrice) * 100)}%
        </span>
      )}
    </div>
  );
}
