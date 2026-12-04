import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useInView, animate } from "framer-motion";
import { ArrowRight, Heart, Zap, Target, Leaf, Quote, Footprints, Medal, Sparkles, Globe, Check } from "lucide-react";
import Breadcrumb from "../components/common/Breadcrumb";
import Section from "../components/common/Section";
import StoryShowcase from "../components/story/StoryShowcase";
import Eyebrow from "../components/common/Eyebrow";

const STATS = [
  { num: 2, suffix: "M+", label: "Pairs shipped", Icon: Footprints },
  { num: 10, suffix: "", label: "World-class brands", Icon: Medal },
  { num: 75, suffix: "+", label: "Signature styles", Icon: Sparkles },
  { num: 40, suffix: "+", label: "Countries moved", Icon: Globe },
];

/* count-up number that animates when scrolled into view */
function CountUp({ value, suffix = "", decimals = 0, duration = 1.5 }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState((reduce ? value : 0).toFixed(decimals));

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setN(v.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [inView, value, decimals, duration, reduce]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

const VALUES = [
  { Icon: Heart, title: "Comfort first", text: "Every pair is engineered around how it feels, mile after mile." },
  { Icon: Zap, title: "Built to move", text: "Responsive materials that return energy with every step." },
  { Icon: Target, title: "Honest design", text: "No gimmicks — considered details that serve the wearer." },
  { Icon: Leaf, title: "Responsible", text: "Thoughtful materials and a commitment to doing better." },
];

export default function OurStory() {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1];
  const fadeUp = reduce
    ? {}
    : { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } };

  return (
    <>
      {/* ---------- Editorial hero ---------- */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -right-32 -top-20 h-[34rem] w-[34rem] rounded-full bg-terra/10 blur-3xl" />
        <div className="container-x relative grid gap-10 py-12 sm:py-16 md:grid-cols-2 md:items-center md:gap-10 lg:min-h-[660px] lg:gap-12 lg:py-20">
          <div className="relative z-10 text-center md:text-left">
            <div className="flex justify-center md:justify-start [&_a]:text-white/60 [&_span]:text-white/90">
              <Breadcrumb trail={[{ label: "Our Story" }]} />
            </div>
            <p className="eyebrow mt-8 !text-champagne sm:mt-10">Our Story</p>
            <h1 className="display-lg mx-auto mt-5 max-w-xl !text-white md:mx-0">
              We move with you.
            </h1>
            <p className="lead mx-auto mt-6 max-w-lg !text-white/70 md:mx-0">
              Premium footwear built on comfort, movement and everyday confidence — for Men, Women and Kids.
            </p>
            <div className="mt-9 flex flex-col flex-wrap justify-center gap-3 sm:flex-row md:justify-start">
              <Link to="/men" className="btn btn-accent max-sm:w-full max-sm:justify-center">Shop the collection <ArrowRight size={16} /></Link>
              <Link to="/try-on" className="btn btn-ghost !border-white/40 !text-white max-sm:w-full max-sm:justify-center">Try it on</Link>
            </div>
          </div>

          <StoryShowcase />
        </div>
      </section>

      {/* ---------- Mission statement ---------- */}
      <Section tone="bg">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-line bg-ivory px-6 py-12 shadow-[0_40px_90px_-60px_rgba(17,24,39,0.45)] sm:px-10 md:px-14 md:py-16"
        >
          {/* decorative texture, glow + oversized quote */}
          <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(17,24,39,0.05)_1px,transparent_1px)] [background-size:22px_22px]" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-60 w-60 rounded-full bg-terra/[0.07] blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 left-1/4 h-52 w-52 rounded-full bg-champagne/10 blur-3xl" />
          <Quote size={130} strokeWidth={1} className="pointer-events-none absolute -left-3 -top-5 text-terra/[0.08]" />

          <div className="relative grid gap-10 md:grid-cols-12 md:gap-12">
            {/* label rail */}
            <div className="md:col-span-4">
              <p className="eyebrow text-terra">Who we are</p>
              <div className="mt-4 flex items-center gap-3">
                <span className="font-heading text-5xl font-extrabold leading-none text-navy">01</span>
                <span className="h-px flex-1 bg-line" />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink2">
                One studio. World-class brands. A single, considered experience.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Design studio", "World brands", "Comfort-led"].map((t) => (
                  <span key={t} className="rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-navy">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* statement */}
            <div className="md:col-span-8">
              <h2 className="font-heading text-[clamp(1.55rem,3vw,2.6rem)] font-extrabold leading-[1.14] tracking-tight text-navy">
                STEPORA began with a simple idea — the right pair should{" "}
                <span className="box-decoration-clone rounded bg-champagne/50 px-1.5 text-navy">
                  feel as good as it looks
                </span>
                .
              </h2>
              <p className="mt-6 max-w-2xl leading-relaxed text-ink2">
                We bring together the world's leading brands and our own design studio into one modern, considered
                experience, so comfort, movement and style never have to compete. From running and training to everyday
                lifestyle and kids' first steps, every style earns its place by how it performs where it matters most —
                on your feet, in your day.
              </p>
              <div className="mt-8 flex items-center gap-3 border-t border-line pt-6">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-navy/15 bg-white font-heading text-sm font-extrabold text-terra">
                  S
                </span>
                <span>
                  <span className="block text-sm font-semibold uppercase tracking-[0.16em] text-navy">The STEPORA Studio</span>
                  <span className="block text-xs text-ink2">Design, craft &amp; fit</span>
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* ---------- Stats band ---------- */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-terra/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-champagne/10 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.05),transparent_55%)]" />

        <div className="container-x relative py-16 md:py-20">
          <div className="mx-auto mb-10 max-w-xl text-center md:mb-14">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-champagne/60" />
              <p className="eyebrow !text-champagne">By the numbers</p>
              <span className="h-px w-8 bg-champagne/60" />
            </div>
            <h2 className="heading-md mt-3 !text-white">Proof that moves with you.</h2>
          </div>

          <motion.div
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={reduce ? undefined : { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
            className="grid grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-5"
          >
            {STATS.map(({ num, suffix, label, Icon }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-terra/60 hover:bg-white/[0.06] hover:shadow-[0_20px_50px_-24px_rgba(217,119,69,0.55)] sm:p-7"
              >
                <span className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-terra to-champagne transition-transform duration-300 group-hover:scale-x-100" />
                <span className="mx-auto mb-4 grid h-11 w-11 place-items-center rounded-full bg-white/[0.06] text-champagne transition-all duration-300 group-hover:scale-110 group-hover:bg-terra group-hover:text-white">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <p className="font-heading text-[clamp(2rem,5vw,3rem)] font-extrabold leading-none tracking-tight">
                  <CountUp value={num} suffix={suffix} />
                </p>
                <p className="mt-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/55 md:text-xs">{label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------- Brand story · what drives us ---------- */}
      <section className="bg-bg">
        <div className="container-x py-[clamp(2.5rem,6vw,6.25rem)]">
          <div className="grid items-center gap-[clamp(1.75rem,5vw,5rem)] lg:grid-cols-[48fr_52fr]">
            {/* Lifestyle image — below content on mobile, left on desktop */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease }}
              className="group relative order-2 overflow-hidden rounded-[clamp(1rem,2vw,1.75rem)] border border-line lg:order-1"
            >
              <img
                src="/worn/d31.png"
                alt="Person wearing premium STEPORA sneakers"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              {/* gradient wash + floating badge */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/70 to-transparent" />
              <motion.div
                animate={reduce ? undefined : { y: [0, -7, 0] }}
                transition={reduce ? undefined : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-4 left-4 hidden items-center gap-3 rounded-2xl border border-white/20 bg-navy/55 px-4 py-3 backdrop-blur-md sm:flex"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/15 text-champagne">
                  <Sparkles size={18} />
                </span>
                <div>
                  <p className="font-heading text-base font-extrabold leading-none text-white">Studio-designed</p>
                  <p className="mt-1.5 text-[0.62rem] uppercase tracking-[0.16em] text-white/60">Made to move</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Brand story content */}
            <motion.div
              initial={reduce ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={reduce ? undefined : { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
              className="order-1 lg:order-2"
            >
              <motion.div variants={fadeUp}>
                <Eyebrow index="02">What drives us</Eyebrow>
              </motion.div>

              <motion.h2
                variants={fadeUp}
                className="mt-[clamp(0.9rem,2vw,1.5rem)] font-heading text-[clamp(1.9rem,3.2vw,3rem)] font-bold leading-[1.1] tracking-tight text-navy"
              >
                Designed for movement,
                <br className="hidden sm:block" /> not the shelf.
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="mt-[clamp(0.9rem,1.8vw,1.4rem)] max-w-xl text-[clamp(0.95rem,1.1vw,1.06rem)] leading-relaxed text-ink2"
              >
                Our vision is to make great footwear feel effortless: the right pair, found fast, that moves with you
                rather than holding you back.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="mt-[clamp(0.75rem,1.5vw,1.25rem)] max-w-xl text-[clamp(0.95rem,1.1vw,1.06rem)] leading-relaxed text-ink2"
              >
                Our mission is comfort, movement and everyday confidence for everyone — Men, Women and Kids — without
                compromise on style or quality.
              </motion.p>

              {/* Statistics — two equal columns with a subtle divider */}
              <motion.div
                variants={fadeUp}
                className="mt-[clamp(1.5rem,3vw,2.5rem)] flex items-center gap-[clamp(1.1rem,3vw,2.5rem)]"
              >
                <div>
                  <p className="font-heading text-[clamp(1.5rem,2vw,1.9rem)] font-extrabold leading-none text-navy">
                    <CountUp value={4.9} decimals={1} suffix="/5" />
                  </p>
                  <p className="mt-2 text-[clamp(0.72rem,0.9vw,0.82rem)] text-ink2">Average rating</p>
                </div>
                <span className="h-10 w-px shrink-0 bg-line" />
                <div>
                  <p className="font-heading text-[clamp(1.5rem,2vw,1.9rem)] font-extrabold leading-none text-navy">
                    <CountUp value={30} suffix="-day" />
                  </p>
                  <p className="mt-2 text-[clamp(0.72rem,0.9vw,0.82rem)] text-ink2">Easy free returns</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ---------- Values ---------- */}
      <section className="relative overflow-hidden bg-navy text-white">
        {/* texture + ambient glows */}
        <div className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:26px_26px]" />
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-terra/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-champagne/10 blur-3xl" />

        <div className="container-x relative py-[clamp(3rem,7vw,7rem)]">
          <div className="mb-[clamp(2rem,4vw,3.5rem)] flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="font-heading text-xs font-extrabold tracking-wider text-champagne">03</span>
                <span className="h-px w-8 bg-champagne/60" />
                <p className="eyebrow !text-champagne">Our philosophy</p>
              </div>
              <h2 className="display-lg mt-3 !text-white">Why choose STEPORA.</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/55 md:text-right">
              Four principles behind every pair — how we design, build and stand behind STEPORA footwear.
            </p>
          </div>

          <motion.div
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={reduce ? undefined : { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
            className="grid gap-4 sm:grid-cols-2 lg:gap-5"
          >
            {VALUES.map(({ Icon, title, text }, i) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="group relative flex gap-5 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-terra/50 hover:bg-white/[0.06] sm:p-8"
              >
                {/* side accent bar */}
                <span className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gradient-to-b from-terra to-champagne transition-transform duration-300 group-hover:scale-y-100" />

                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/[0.06] text-champagne transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-terra group-hover:text-white">
                  <Icon size={24} />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <h3 className="font-heading text-lg font-bold text-white">{title}</h3>
                    <span className="font-heading text-xs font-extrabold text-white/25">0{i + 1}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------- Kids feature split ---------- */}
      <Section tone="ivory">
        <div className="grid items-center gap-[clamp(1.75rem,5vw,5rem)] lg:grid-cols-2">
          {/* content */}
          <motion.div
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={reduce ? undefined : { hidden: {}, show: { transition: { staggerChildren: 0.11 } } }}
            className="order-1"
          >
            <motion.div variants={fadeUp}>
              <Eyebrow index="04">For every age</Eyebrow>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="mt-[clamp(0.9rem,2vw,1.5rem)] font-heading text-[clamp(1.7rem,2.8vw,2.6rem)] font-bold leading-[1.12] tracking-tight text-navy"
            >
              Built for first steps and finish lines alike.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-[clamp(0.9rem,1.8vw,1.4rem)] max-w-lg text-[clamp(0.95rem,1.1vw,1.06rem)] leading-relaxed text-ink2"
            >
              Our kids' range carries the same obsession with comfort and durability as everything else we make —
              lightweight, supportive and ready for playgrounds, classrooms and everywhere in between.
            </motion.p>

            <motion.ul variants={fadeUp} className="mt-6 grid max-w-md gap-3 sm:grid-cols-2">
              {["Lightweight build", "Extra support", "Durable materials", "Easy on & off"].map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm font-medium text-navy">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-terra/10 text-terra">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </motion.ul>

            <motion.div variants={fadeUp}>
              <Link to="/kids" className="btn btn-primary mt-8">Explore kids <ArrowRight size={16} /></Link>
            </motion.div>
          </motion.div>

          {/* image with hover zoom + floating badge */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
            className="group relative order-2 overflow-hidden rounded-[clamp(1rem,2vw,1.75rem)] border border-line"
          >
            <img
              src="/worn/d35.png"
              alt="Child wearing STEPORA kids footwear"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            {/* bottom scrim so the badge always reads cleanly */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/70 to-transparent" />
            <motion.div
              animate={reduce ? undefined : { y: [0, -7, 0] }}
              transition={reduce ? undefined : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-4 left-4 hidden items-center gap-3 rounded-2xl border border-white/20 bg-navy/55 px-4 py-3 backdrop-blur-md sm:flex"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/15 text-sm font-extrabold text-white">K</span>
              <div>
                <p className="font-heading text-base font-extrabold leading-none text-white">Kids' range</p>
                <p className="mt-1.5 text-[0.62rem] uppercase tracking-[0.16em] text-white/60">Toddler to youth</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Section>

      {/* ---------- CTA ---------- */}
      <Section tone="bg">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease }}
          className="relative overflow-hidden rounded-[clamp(1.5rem,3vw,2.25rem)] bg-navy px-6 py-16 text-center text-white sm:px-8 md:py-24"
        >
          {/* texture + glows */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.6] [background-image:radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:24px_24px]" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-terra/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-champagne/20 blur-3xl" />

          <p className="relative mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white/70 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-terra shadow-[0_0_12px_rgba(217,119,69,0.9)]" />
            Your next pair awaits
          </p>
          <h2 className="display-lg relative !text-white">Ready to move?</h2>
          <p className="relative mx-auto mt-4 max-w-md text-white/70">
            Explore the full STEPORA collection and find the pair that moves with you.
          </p>
          <div className="relative mt-9 flex flex-col flex-wrap justify-center gap-3 sm:flex-row">
            <Link to="/men" className="btn btn-accent max-sm:w-full max-sm:justify-center">Shop the collection <ArrowRight size={16} /></Link>
            <Link to="/brands" className="btn btn-ghost !border-white/40 !text-white max-sm:w-full max-sm:justify-center">Browse brands</Link>
          </div>
        </motion.div>
      </Section>
    </>
  );
}
