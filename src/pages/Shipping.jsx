import { Link } from "react-router-dom";
import { Truck, Zap, Globe, PackageCheck, ArrowRight, ShieldCheck } from "lucide-react";
import PageBanner from "../components/common/PageBanner";
import Eyebrow from "../components/common/Eyebrow";

const OPTIONS = [
  { Icon: Truck, name: "Standard", time: "3–6 business days", price: "Free over ₹2,999", note: "Otherwise ₹99 flat" },
  { Icon: Zap, name: "Express", time: "1–2 business days", price: "₹199", note: "Order by 2pm for same-day dispatch" },
  { Icon: Globe, name: "International", time: "7–14 business days", price: "Calculated at checkout", note: "Duties shown before you pay" },
];

const STEPS = [
  { Icon: PackageCheck, title: "Order placed", text: "You receive an instant confirmation email with your order number." },
  { Icon: ShieldCheck, title: "Quality checked & packed", text: "Every pair is inspected and carefully packed within 24–48 hours." },
  { Icon: Truck, title: "Dispatched & tracked", text: "We email a live tracking link the moment your parcel ships." },
];

export default function Shipping() {
  return (
    <>
      <PageBanner
        eyebrow="Delivery"
        title="Shipping information"
        subtitle="Fast, tracked and reliable delivery — in India and to 40+ countries worldwide."
        image="/banners/mens-shoes.png"
        trail={[{ label: "Shipping Info" }]}
      />

      <section className="bg-bg">
        <div className="container-x py-14 md:py-20">
          {/* options */}
          <div className="grid gap-5 md:grid-cols-3">
            {OPTIONS.map(({ Icon, name, time, price, note }) => (
              <div
                key={name}
                className="group rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-terra/50 hover:shadow-[0_24px_50px_-30px_rgba(17,24,39,0.35)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-ivory text-terra transition-colors group-hover:bg-terra group-hover:text-white">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold text-navy">{name}</h3>
                <p className="mt-1 text-sm text-ink2">{time}</p>
                <p className="mt-4 font-heading text-base font-extrabold text-navy">{price}</p>
                <p className="mt-1 text-xs text-ink2">{note}</p>
              </div>
            ))}
          </div>

          {/* how it works */}
          <div className="mt-16">
            <Eyebrow className="mb-8">How delivery works</Eyebrow>
            <div className="grid gap-5 md:grid-cols-3">
              {STEPS.map(({ Icon, title, text }, i) => (
                <div key={title} className="relative rounded-2xl border border-line bg-white p-7">
                  <span className="absolute right-6 top-6 font-heading text-sm font-extrabold text-navy/15">0{i + 1}</span>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-ivory text-terra">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-5 font-heading text-base font-bold text-navy">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink2">{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* notes + CTA */}
          <div className="mt-12 grid gap-5 lg:grid-cols-[1.4fr_0.6fr]">
            <div className="rounded-2xl border border-line bg-white p-7">
              <h3 className="font-heading text-base font-bold text-navy">Good to know</h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink2">
                <li>• Orders are processed Monday to Saturday, excluding public holidays.</li>
                <li>• Delivery estimates begin from dispatch, not the time of order.</li>
                <li>• We'll always email a tracking link once your parcel leaves our warehouse.</li>
                <li>• A signature may be required for high-value orders.</li>
              </ul>
            </div>
            <div className="flex flex-col justify-between gap-4 rounded-2xl bg-navy p-7 text-white">
              <div>
                <h3 className="font-heading text-base font-bold">Need help?</h3>
                <p className="mt-1 text-sm text-white/60">Our team can update you on any order.</p>
              </div>
              <Link to="/contact" className="btn btn-accent w-fit">
                Contact us <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
