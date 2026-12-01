import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

// trail: [{ label, to? }]
export default function Breadcrumb({ trail = [] }) {
  return (
    <nav className="flex flex-wrap items-center gap-1.5 text-xs text-ink2">
      <Link to="/" className="transition-colors hover:text-terra">Home</Link>
      {trail.map((t, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <ChevronRight size={12} className="text-ink2/50" />
          {t.to ? (
            <Link to={t.to} className="transition-colors hover:text-terra">{t.label}</Link>
          ) : (
            <span className="font-medium text-navy">{t.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
