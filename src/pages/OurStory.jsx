import { Link } from "react-router-dom";
import { Heart, Zap, Target, Leaf, ArrowRight } from "lucide-react";
import PageBanner from "../components/common/PageBanner";
import Section from "../components/common/Section";

const PILLARS = [
  { Icon: Heart, title: "Comfort first", text: "Every pair is engineered around how it feels, mile after mile." },
  { Icon: Zap, title: "Built to move", text: "Responsive materials that return energy with every step." },
  { Icon: Target, title: "Honest design", text: "No gimmicks — considered details that serve the wearer." },
  { Icon: Leaf, title: "Responsible", text: "Thoughtful materials and a commitment to doing better." },
];

const BLOCKS = [
  { h: "Who we are", p: "STEPORA is a premium footwear destination bringing together the world's leading brands and our own design philosophy — all in one considered, modern experience." },
  { h: "Our vision", p: "To make great footwear feel effortless: the right pair, found fast, that moves with you rather than holding you back." },
  { h: "Our mission", p: "Comfort, movement and everyday confidence for everyone — Men, Women and Kids — without compromise on style or quality." },
  { h: "Designed for movement", p: "From the first sketch to the final stitch, every STEPORA style is built to perform in real life, not just on the shelf." },
];

export default function OurStory() {
  return (
    <>
      <PageBanner
        dark
        eyebrow="Our Story"
        title="Every step has a story."
        subtitle="Premium footwear built on comfort, movement and everyday confidence."
        trail={[{ label: "Our Story" }]}
      />

      <Section tone="bg">
        <div className="grid gap-10 lg:grid-cols-2">
          {BLOCKS.map((b) => (
            <div key={b.h} className="rounded-2xl border border-line bg-white p-8">
              <h2 className="font-heading text-2xl font-extrabold text-navy">{b.h}</h2>
              <p className="mt-3 leading-relaxed text-ink2">{b.p}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="ivory">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow text-terra">Our philosophy</p>
          <h2 className="display-lg mt-3 text-navy">Why choose STEPORA.</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-line bg-white p-7 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-ivory text-terra">
                <Icon size={22} />
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink2">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="bg">
        <div className="relative overflow-hidden rounded-3xl bg-navy px-8 py-14 text-center text-white md:py-20">
          <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-terra/25 blur-3xl" />
          <h2 className="display-lg relative !text-white">Ready to move?</h2>
          <p className="relative mx-auto mt-3 max-w-md text-white/70">Explore the full STEPORA collection and find your next pair.</p>
          <Link to="/men" className="btn btn-accent relative mt-8">Shop the collection <ArrowRight size={16} /></Link>
        </div>
      </Section>
    </>
  );
}
