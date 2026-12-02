import { Link } from "react-router-dom";
import { ArrowRight, Heart, Zap, Target, Leaf, Quote } from "lucide-react";
import Breadcrumb from "../components/common/Breadcrumb";
import Section from "../components/common/Section";

const STATS = [
  { value: "2M+", label: "Pairs shipped" },
  { value: "10", label: "World-class brands" },
  { value: "75+", label: "Signature styles" },
  { value: "40+", label: "Countries moved" },
];

const VALUES = [
  { Icon: Heart, title: "Comfort first", text: "Every pair is engineered around how it feels, mile after mile." },
  { Icon: Zap, title: "Built to move", text: "Responsive materials that return energy with every step." },
  { Icon: Target, title: "Honest design", text: "No gimmicks — considered details that serve the wearer." },
  { Icon: Leaf, title: "Responsible", text: "Thoughtful materials and a commitment to doing better." },
];

export default function OurStory() {
  return (
    <>
      {/* ---------- Editorial hero ---------- */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -right-32 -top-20 h-[34rem] w-[34rem] rounded-full bg-terra/10 blur-3xl" />
        <div className="container-x relative grid gap-10 py-12 sm:py-16 lg:min-h-[660px] lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12 lg:py-20">
          <div className="relative z-10">
            <div className="[&_a]:text-white/60 [&_span]:text-white/90">
              <Breadcrumb trail={[{ label: "Our Story" }]} />
            </div>
            <p className="eyebrow mt-10 !text-champagne">Our Story</p>
            <h1 className="display-lg mt-5 max-w-xl !text-white">
              We move with you.
            </h1>
            <p className="lead mt-6 max-w-lg !text-white/70">
              Premium footwear built on comfort, movement and everyday confidence — for Men, Women and Kids.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/men" className="btn btn-accent">Shop the collection <ArrowRight size={16} /></Link>
              <Link to="/try-on" className="btn btn-ghost !border-white/40 !text-white">Try it on</Link>
            </div>
          </div>

          <div className="relative mx-auto h-[370px] w-full max-w-[560px] sm:h-[500px] lg:h-[540px]">
            <div className="absolute inset-[8%] rounded-full border border-white/10 bg-white/[0.03]" />
            <div className="absolute inset-[18%] rounded-full border border-terra/20" />
            <div className="absolute bottom-[10%] left-[16%] h-10 w-[68%] rounded-full bg-black/40 blur-2xl" />
            <img
              src="/products/p2-cut.png"
              alt="Navy STEPORA sneaker"
              className="absolute left-[5%] top-[9%] z-10 w-[83%] -rotate-[12deg] drop-shadow-2xl transition-transform duration-700 hover:scale-105"
              loading="eager"
            />
            <img
              src="/products/p10-cut.png"
              alt="STEPORA sneaker in a second colorway"
              className="absolute right-0 top-[35%] z-20 w-[55%] rotate-[12deg] drop-shadow-2xl transition-transform duration-700 hover:scale-105"
              loading="eager"
            />
            <img
              src="/products/d1-cut.png"
              alt="STEPORA sneaker in a light colorway"
              className="absolute bottom-0 left-[2%] z-30 w-[53%] -rotate-[7deg] drop-shadow-2xl transition-transform duration-700 hover:scale-105"
              loading="lazy"
            />
            <div className="absolute right-0 top-[8%] z-40 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/85 backdrop-blur">
              The STEPORA edit
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Mission statement ---------- */}
      <Section tone="bg">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-terra">Who we are</p>
          <p className="mt-5 font-heading text-2xl font-bold leading-snug text-navy md:text-3xl">
            STEPORA began with a simple idea — the right pair should feel as good as it looks.
          </p>
          <p className="mt-6 leading-relaxed text-ink2">
            We bring together the world's leading brands and our own design studio into one modern, considered
            experience, so comfort, movement and style never have to compete. From running and training to everyday
            lifestyle and kids' first steps, every style earns its place by how it performs where it matters most —
            on your feet, in your day.
          </p>
        </div>
      </Section>

      {/* ---------- Stats band ---------- */}
      <section className="bg-navy text-white">
        <div className="container-x grid grid-cols-2 gap-8 py-14 md:grid-cols-4 md:py-16">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-heading text-4xl font-extrabold tracking-tight md:text-5xl">{s.value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/60">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Vision / mission split ---------- */}
      <Section tone="bg">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <img
            src="/worn/d31.png"
            alt="STEPORA footwear on model"
            className="aspect-[4/5] w-full rounded-3xl border border-line object-cover"
            loading="lazy"
          />
          <div>
            <p className="eyebrow text-terra">What drives us</p>
            <h2 className="heading-md mt-3 text-navy">Designed for movement, not the shelf.</h2>
            <p className="mt-5 leading-relaxed text-ink2">
              Our vision is to make great footwear feel effortless: the right pair, found fast, that moves with you
              rather than holding you back.
            </p>
            <p className="mt-4 leading-relaxed text-ink2">
              Our mission is comfort, movement and everyday confidence for everyone — Men, Women and Kids — without
              compromise on style or quality.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
              <div>
                <p className="font-heading text-2xl font-extrabold text-navy">4.9/5</p>
                <p className="text-sm text-ink2">Average rating</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-extrabold text-navy">30-day</p>
                <p className="text-sm text-ink2">Easy free returns</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ---------- Quote ---------- */}
      <Section tone="ivory">
        <div className="mx-auto max-w-3xl text-center">
          <Quote size={34} className="mx-auto text-terra" />
          <p className="mt-6 font-heading text-2xl font-bold leading-snug text-navy md:text-4xl">
            "We don't design shoes to sit on a shelf. We design them for the next step, and the thousand after it."
          </p>
          <p className="mt-6 text-sm uppercase tracking-[0.18em] text-ink2">The STEPORA Studio</p>
        </div>
      </Section>

      {/* ---------- Values ---------- */}
      <Section tone="bg">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow text-terra">Our philosophy</p>
          <h2 className="display-lg mt-3 text-navy">Why choose STEPORA.</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ Icon, title, text }) => (
            <div
              key={title}
              className="group rounded-2xl border border-line bg-white p-7 transition-colors hover:border-terra"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-ivory text-terra transition-colors group-hover:bg-terra group-hover:text-white">
                <Icon size={22} />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink2">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- Kids feature split ---------- */}
      <Section tone="ivory">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <p className="eyebrow text-terra">For every age</p>
            <h2 className="heading-md mt-3 text-navy">Built for first steps and finish lines alike.</h2>
            <p className="mt-5 leading-relaxed text-ink2">
              Our kids' range carries the same obsession with comfort and durability as everything else we make —
              lightweight, supportive and ready for playgrounds, classrooms and everywhere in between.
            </p>
            <Link to="/kids" className="btn btn-primary mt-7">Explore kids <ArrowRight size={16} /></Link>
          </div>
          <img
            src="/worn/d35.png"
            alt="STEPORA kids footwear"
            className="order-1 aspect-[4/5] w-full rounded-3xl border border-line object-cover lg:order-2"
            loading="lazy"
          />
        </div>
      </Section>

      {/* ---------- CTA ---------- */}
      <Section tone="bg">
        <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-16 text-center text-white sm:px-8 md:py-24">
          <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-terra/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-champagne/20 blur-3xl" />
          <h2 className="display-lg relative !text-white">Ready to move?</h2>
          <p className="relative mx-auto mt-4 max-w-md text-white/70">
            Explore the full STEPORA collection and find the pair that moves with you.
          </p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/men" className="btn btn-accent">Shop the collection <ArrowRight size={16} /></Link>
            <Link to="/brands" className="btn btn-ghost !border-white/40 !text-white">Browse brands</Link>
          </div>
        </div>
      </Section>
    </>
  );
}
