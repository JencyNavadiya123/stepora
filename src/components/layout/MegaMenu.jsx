import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MEGA } from "../../data/nav";

export default function MegaMenu({ active }) {
  const data = MEGA[active];
  if (!data) return null;
  const base = `/${active.toLowerCase()}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22 }}
      className="absolute inset-x-0 top-full hidden border-t border-line bg-bg text-ink backdrop-blur-xl lg:block"
    >
      <div className="container-x grid grid-cols-12 gap-10 py-10">
        {data.columns.map((col) => (
          <div key={col.title} className="col-span-3">
            <h4 className="mb-5 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ink2">
              {col.title}
            </h4>
            <ul className="space-y-3">
              {col.links.map((l) => (
                <li key={l}>
                  <Link to={base} className="font-heading text-[0.95rem] font-medium text-ink transition-colors hover:text-terra">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="col-span-6">
          <div className="relative flex h-full min-h-[210px] flex-col justify-end overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-ivory to-white p-7">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-champagne/30 blur-3xl" />
            <p className="eyebrow text-terra">{data.feature.kicker}</p>
            <p className="mt-2 max-w-xs heading-md text-navy">{data.feature.title}</p>
            <Link to={base} className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-semibold text-navy underline-offset-4 hover:text-terra hover:underline">
              {data.feature.cta} →
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
