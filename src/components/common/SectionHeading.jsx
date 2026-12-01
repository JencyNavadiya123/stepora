import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function SectionHeading({ eyebrow, title, subtitle, link, linkLabel = "View all", align = "left" }) {
  return (
    <div className={`mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${align === "center" ? "text-center" : ""}`}>
      <div className={align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"}>
        {eyebrow && <p className="eyebrow mb-3 text-terra">{eyebrow}</p>}
        <h2 className="display-lg text-navy">{title}</h2>
        {subtitle && <p className="lead mt-3">{subtitle}</p>}
      </div>
      {link && (
        <Link
          to={link}
          className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold uppercase tracking-wider text-navy transition-colors hover:text-terra"
        >
          {linkLabel}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
