import Breadcrumb from "./Breadcrumb";

export default function PageBanner({ eyebrow, title, subtitle, trail, dark = false }) {
  return (
    <section className={`relative overflow-hidden ${dark ? "bg-navy text-white" : "bg-ivory text-navy"}`}>
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-terra/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-champagne/25 blur-3xl" />
      <div className="container-x relative py-14 md:py-20">
        <div className={dark ? "[&_a]:text-white/70 [&_span]:text-white" : ""}>
          {trail && <Breadcrumb trail={trail} />}
        </div>
        {eyebrow && <p className={`eyebrow mt-6 ${dark ? "!text-champagne" : "text-terra"}`}>{eyebrow}</p>}
        <h1 className="display-lg mt-3 max-w-3xl">{title}</h1>
        {subtitle && <p className={`lead mt-4 max-w-xl ${dark ? "!text-white/70" : ""}`}>{subtitle}</p>}
      </div>
    </section>
  );
}
