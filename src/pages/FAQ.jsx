import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import PageBanner from "../components/common/PageBanner";

const GROUPS = [
  {
    title: "Orders & Payment",
    items: [
      { q: "How do I place an order?", a: "Browse the collection, pick your size and colour, add to bag and check out. You'll get an email confirmation with your order number right away." },
      { q: "Which payment methods do you accept?", a: "We accept major credit and debit cards, UPI, net banking and popular wallets. Cash on delivery is available on eligible pin codes." },
      { q: "Can I change or cancel my order?", a: "You can cancel or edit an order within 2 hours of placing it from your account, before it enters processing. After that, contact our team and we'll do our best to help." },
    ],
  },
  {
    title: "Shipping & Delivery",
    items: [
      { q: "How long does delivery take?", a: "Standard delivery arrives in 3–6 business days. Express delivery, where available, arrives in 1–2 business days. You'll see the exact estimate at checkout." },
      { q: "Do you ship internationally?", a: "Yes — we ship to 40+ countries. International timelines and duties vary by destination and are shown at checkout." },
      { q: "How do I track my order?", a: "Open the tracking link in your dispatch email, or contact our team with your order number and we'll update you." },
    ],
  },
  {
    title: "Sizing, Returns & Product",
    items: [
      { q: "What is your return policy?", a: "Unworn items in original packaging can be returned within 30 days for a full refund or exchange. See the Returns & Exchanges page for the full details." },
      { q: "How do I find my size?", a: "Each product page has a size guide with measurements. If you're between sizes, we generally recommend sizing up for a relaxed fit." },
      { q: "Are the products authentic?", a: "Every pair is sourced through authorised channels and quality-checked before dispatch, so you always get the genuine article." },
    ],
  },
];

export default function FAQ() {
  const [open, setOpen] = useState("0-0");

  return (
    <>
      <PageBanner
        eyebrow="Help centre"
        title="Frequently asked questions"
        subtitle="Everything you need to know about orders, shipping, sizing and returns. Can't find your answer? We're one message away."
        image="/banners/mens-shoes.png"
        trail={[{ label: "FAQs" }]}
      />

      <section className="bg-bg">
        <div className="container-x py-14 md:py-20">
          <div className="mx-auto max-w-3xl space-y-10">
            {GROUPS.map((group, gi) => (
              <div key={group.title}>
                <div className="mb-4 flex items-center gap-3">
                  <span className="font-heading text-xs font-extrabold tracking-wider text-terra">0{gi + 1}</span>
                  <span className="h-px w-8 bg-terra" />
                  <h2 className="font-heading text-lg font-bold text-navy">{group.title}</h2>
                </div>

                <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
                  {group.items.map((item, ii) => {
                    const id = `${gi}-${ii}`;
                    const isOpen = open === id;
                    return (
                      <div key={id}>
                        <button
                          onClick={() => setOpen(isOpen ? null : id)}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                          aria-expanded={isOpen}
                        >
                          <span className="font-heading text-[0.98rem] font-bold text-navy">{item.q}</span>
                          <span
                            className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                              isOpen ? "rotate-45 border-terra bg-terra text-white" : "border-line text-navy"
                            }`}
                          >
                            <Plus size={16} />
                          </span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="px-5 pb-5 text-sm leading-relaxed text-ink2">{item.a}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* contact CTA */}
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-navy p-6 text-white sm:flex-row sm:items-center sm:p-8">
              <div>
                <h3 className="font-heading text-lg font-bold">Still have a question?</h3>
                <p className="mt-1 text-sm text-white/60">Our team is happy to help with anything we missed.</p>
              </div>
              <Link to="/contact" className="btn btn-accent shrink-0">
                Contact us <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
