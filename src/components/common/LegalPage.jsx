import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Mail, ArrowUp, FileText, RefreshCw, MessageCircle } from "lucide-react";
import PageBanner from "./PageBanner";

const GLANCE = [
  { Icon: FileText, title: "Plain language", text: "Written to be read, not decoded." },
  { Icon: RefreshCw, title: "Kept current", text: "Reviewed and updated regularly." },
  { Icon: MessageCircle, title: "Always ask", text: "Questions? We're one email away." },
];

/**
 * Shared layout for legal/policy pages.
 * sections: [{ id, title, body: (string | { list: string[] })[] }]
 */
export default function LegalPage({ eyebrow, title, subtitle, updated, sections }) {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1];
  const [active, setActive] = useState(sections[0]?.id);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });

  // scroll-spy: highlight the section currently in view
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-25% 0px -65% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [sections]);

  return (
    <>
      {/* reading progress */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 top-0 z-[60] h-1 w-full origin-left bg-gradient-to-r from-terra to-champagne"
      />

      <PageBanner
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        image="/banners/mens-shoes.png"
        trail={[{ label: title }]}
      />

      <section className="bg-ivory">
        <div className="container-x py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[250px_1fr] lg:gap-16">
            {/* sticky table of contents */}
            <aside className="lg:sticky lg:top-28 lg:h-fit">
              {updated && (
                <p className="mb-5 inline-flex rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-ink2">
                  Last updated · {updated}
                </p>
              )}
              <p className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink2">Contents</p>
              <nav className="flex flex-col border-l border-line">
                {sections.map((s, i) => {
                  const on = active === s.id;
                  return (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className={`-ml-px flex items-center gap-2.5 border-l-2 py-1.5 pl-4 text-sm transition-colors ${
                        on ? "border-terra font-semibold text-navy" : "border-transparent text-ink2 hover:text-navy"
                      }`}
                    >
                      <span className={`font-heading text-xs font-extrabold ${on ? "text-terra" : "text-navy/30"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {s.title}
                    </a>
                  );
                })}
              </nav>
            </aside>

            {/* content */}
            <div className="max-w-3xl">
              {/* at a glance */}
              <div className="grid gap-3 sm:grid-cols-3">
                {GLANCE.map(({ Icon, title: t, text }) => (
                  <div key={t} className="rounded-2xl border border-line bg-white p-5">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-ivory text-terra">
                      <Icon size={18} />
                    </span>
                    <p className="mt-3 font-heading text-sm font-bold text-navy">{t}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink2">{text}</p>
                  </div>
                ))}
              </div>

              {/* editorial sections */}
              <div className="mt-12">
                {sections.map((s, i) => (
                  <motion.section
                    key={s.id}
                    id={s.id}
                    initial={reduce ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, ease }}
                    className="scroll-mt-28 grid gap-x-7 gap-y-4 border-t border-line py-9 first:border-t-0 first:pt-0 md:grid-cols-[auto_1fr]"
                  >
                    <div className="flex items-center gap-3 md:block">
                      <span className="font-heading text-4xl font-extrabold leading-none text-navy/15">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div>
                      <h2 className="font-heading text-xl font-bold text-navy md:text-2xl">{s.title}</h2>
                      <div className="mt-4 space-y-3">
                        {s.body.map((b, bi) =>
                          typeof b === "string" ? (
                            <p key={bi} className="leading-relaxed text-ink2">{b}</p>
                          ) : (
                            <ul key={bi} className="space-y-2">
                              {b.list.map((li) => (
                                <li key={li} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink2">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terra" />
                                  {li}
                                </li>
                              ))}
                            </ul>
                          )
                        )}
                      </div>
                    </div>
                  </motion.section>
                ))}
              </div>

              {/* outro / contact */}
              <div className="mt-6 flex flex-col items-start justify-between gap-4 overflow-hidden rounded-2xl bg-navy p-6 text-white sm:flex-row sm:items-center sm:p-8">
                <div className="flex items-start gap-3">
                  <Mail size={22} className="mt-0.5 text-champagne" />
                  <div>
                    <p className="font-heading text-base font-bold">Questions about this page?</p>
                    <p className="mt-1 text-sm text-white/60">We're happy to explain anything in plain language.</p>
                  </div>
                </div>
                <a href="mailto:support@stepora.com" className="btn btn-accent shrink-0">Email us</a>
              </div>

              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink2 transition-colors hover:text-terra"
              >
                Back to top <ArrowUp size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
