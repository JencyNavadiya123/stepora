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
      className="absolute inset-x-0 top-full hidden border-t border-line bg-ivory text-ink backdrop-blur-xl lg:block"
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
          <div className="group relative flex h-full min-h-[210px] flex-col justify-end overflow-hidden rounded-2xl border border-line p-7">
            <img
              src="/banners/sneakers-circle.png"
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/30 to-transparent" />
            <div className="relative">
              <p className="eyebrow text-champagne">{data.feature.kicker}</p>
              <p className="mt-2 max-w-xs heading-md text-white">{data.feature.title}</p>
              <Link to={base} className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:text-champagne hover:underline">
                {data.feature.cta} →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
