import { motion, useReducedMotion } from "framer-motion";
import Breadcrumb from "./Breadcrumb";

// Default backdrop photo for shop/collection banners (three-shoe composition)
const COLLAGE_IMAGE = "/banners/mens-shoes.png";

export default function PageBanner({ eyebrow, title, subtitle, trail, dark = false, image, collage = false }) {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1];
  const bgImage = image || (collage ? COLLAGE_IMAGE : null);
  const hasImg = Boolean(bgImage);
  const onDark = dark || hasImg; // image banners use light text
  const up = reduce
    ? {}
    : { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } };

  return (
    <section
      className={`relative overflow-hidden border-b ${
        onDark ? "border-white/10 bg-navy text-white" : "border-line bg-ivory text-navy"
      }`}
    >
      {/* full-bleed photo background */}
      {hasImg && (
        <>
          <motion.img
            src={bgImage}
            alt=""
            aria-hidden="true"
            initial={reduce ? false : { scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {/* readability + mood overlays (lighter — lets the photo show through) */}
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/50 to-navy/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" />
          {/* accent glows */}
          <div className="pointer-events-none absolute right-[14%] top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-champagne/15 blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 rounded-full bg-terra/15 blur-3xl" />
        </>
      )}

      {/* dot-grid texture (plain banners only) */}
      {!hasImg && (
        <div
          className={`pointer-events-none absolute inset-0 opacity-50 [background-size:24px_24px] ${
            onDark
              ? "[background-image:radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)]"
              : "[background-image:radial-gradient(rgba(17,24,39,0.05)_1px,transparent_1px)]"
          }`}
        />
      )}

      {/* ambient glows */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-terra/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-champagne/20 blur-3xl" />

      <div className={`container-x relative ${hasImg ? "py-[clamp(3.5rem,8vw,7rem)]" : "py-[clamp(2.5rem,6vw,5.5rem)]"}`}>
        <div className={onDark ? "[&_a]:text-white/70 [&_span]:text-white" : ""}>
          {trail && <Breadcrumb trail={trail} />}
        </div>

        <motion.div
          initial={reduce ? false : "hidden"}
          animate="show"
          variants={reduce ? undefined : { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } }}
        >
          {eyebrow && (
            <motion.div variants={up} className="mt-6 flex items-center gap-3">
              <span className={`h-px w-8 ${onDark ? "bg-champagne/70" : "bg-terra"}`} />
              <p className={`eyebrow ${onDark ? "!text-champagne" : "text-terra"}`}>{eyebrow}</p>
            </motion.div>
          )}
          <motion.h1 variants={up} className="display-lg mt-3 max-w-3xl">
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p variants={up} className={`lead mt-4 max-w-xl ${onDark ? "!text-white/70" : ""}`}>
              {subtitle}
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
