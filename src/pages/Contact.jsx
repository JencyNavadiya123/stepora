import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, Check, Camera, Globe, AtSign, Timer, MessageSquareHeart } from "lucide-react";
import PageBanner from "../components/common/PageBanner";
import Eyebrow from "../components/common/Eyebrow";

const INFO = [
  { Icon: Mail, label: "Email us", value: "support@stepora.com", href: "mailto:support@stepora.com" },
  { Icon: Phone, label: "Call us", value: "+91 98765 43210", href: "tel:+919876543210" },
  { Icon: MapPin, label: "Visit us", value: "4th Floor, Design District, Bengaluru 560001" },
  { Icon: Clock, label: "Working hours", value: "Mon–Sat · 9:00am – 7:00pm IST" },
];

const SOCIAL = [Camera, Globe, AtSign];

export default function Contact() {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1];
  const [sent, setSent] = useState(false);

  const field =
    "h-12 w-full rounded-xl border border-line bg-bg px-4 text-sm text-navy outline-none transition-colors placeholder:text-ink2/60 focus:border-terra focus:bg-white";
  const labelCls = "mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-navy/70";

  const reveal = {
    initial: reduce ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.6, ease },
  };

  return (
    <>
      <PageBanner
        eyebrow="We're here to help"
        title="Contact us"
        subtitle="Questions about sizing, orders or anything else? Our team usually replies within one business day."
        image="/banners/mens-shoes.png"
        trail={[{ label: "Contact Us" }]}
      />

      <section className="bg-bg">
        <div className="container-x grid gap-8 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* form card */}
          <motion.div
            {...reveal}
            className="rounded-3xl border border-line bg-white p-6 shadow-[0_34px_80px_-56px_rgba(17,24,39,0.45)] sm:p-9"
          >
            <Eyebrow>Send us a message</Eyebrow>
            <h2 className="heading-md mt-3 text-navy">Let's talk.</h2>
            <p className="mt-2 max-w-md text-ink2">
              Fill in the form and we'll get back to you shortly — or reach us directly using the details on the right.
            </p>

            {sent ? (
              <div className="mt-7 flex items-start gap-4 rounded-2xl border border-terra/30 bg-ivory p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-terra/10 text-terra">
                  <Check size={22} strokeWidth={2.5} />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold text-navy">Message sent</h3>
                  <p className="mt-1 text-sm text-ink2">
                    Thanks for reaching out. We'll reply to your email within one business day.
                  </p>
                  <button onClick={() => setSent(false)} className="mt-4 text-sm font-semibold text-terra hover:underline">
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-7 grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className={labelCls}>Full name</span>
                  <input required placeholder="Jordan Rivera" className={field} />
                </label>
                <label className="block">
                  <span className={labelCls}>Email address</span>
                  <input required type="email" placeholder="you@email.com" className={field} />
                </label>
                <label className="block sm:col-span-2">
                  <span className={labelCls}>Subject</span>
                  <input placeholder="What's this about?" className={field} />
                </label>
                <label className="block sm:col-span-2">
                  <span className={labelCls}>Message</span>
                  <textarea
                    required
                    rows={5}
                    placeholder="How can we help?"
                    className="w-full resize-none rounded-xl border border-line bg-bg px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-ink2/60 focus:border-terra focus:bg-white"
                  />
                </label>
                <button type="submit" className="btn btn-accent sm:col-span-2 sm:w-fit">
                  Send message <Send size={16} />
                </button>
              </form>
            )}
          </motion.div>

          {/* info column */}
          <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.1 }} className="flex flex-col gap-4">
            {/* reply-time highlight */}
            <div className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-terra/10 text-terra">
                <Timer size={20} />
              </span>
              <div>
                <p className="font-heading text-base font-extrabold text-navy">Replies within 24 hrs</p>
                <p className="text-sm text-ink2">Real people, Monday to Saturday.</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {INFO.map(({ Icon, label, value, href }) => (
                <div
                  key={label}
                  className="group flex items-start gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-terra/50"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ivory text-terra transition-colors group-hover:bg-terra group-hover:text-white">
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink2">{label}</p>
                    {href ? (
                      <a href={href} className="mt-1 block font-medium text-navy hover:text-terra">{value}</a>
                    ) : (
                      <p className="mt-1 font-medium text-navy">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-navy p-6 text-white">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-terra/20 blur-3xl" />
              <div className="relative flex items-start gap-3">
                <MessageSquareHeart size={22} className="mt-0.5 text-champagne" />
                <div>
                  <p className="font-heading text-base font-bold">Follow STEPORA</p>
                  <p className="mt-1 text-sm text-white/60">For drops, stories and behind-the-scenes.</p>
                </div>
              </div>
              <div className="relative mt-4 flex gap-2.5">
                {SOCIAL.map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="Social link"
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 transition-colors hover:border-terra hover:bg-terra hover:text-white"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
