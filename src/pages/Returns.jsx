import { Link } from "react-router-dom";
import { RefreshCw, PackageOpen, CreditCard, CalendarClock, Check, X, ArrowRight } from "lucide-react";
import PageBanner from "../components/common/PageBanner";
import Eyebrow from "../components/common/Eyebrow";

const STEPS = [
  { Icon: PackageOpen, title: "Start your return", text: "Open your account, pick the order and select the items you'd like to return or exchange." },
  { Icon: RefreshCw, title: "Pack it up", text: "Place the unworn items back in their original box and attach the prepaid return label." },
  { Icon: CreditCard, title: "Get your refund", text: "Once we receive and check your return, refunds are issued to your original payment method in 5–7 days." },
];

const ALLOWED = [
  "Returned within 30 days of delivery",
  "Unworn, unwashed and undamaged",
  "In the original box and packaging",
  "With all tags and accessories attached",
];

const NOT_ALLOWED = [
  "Worn or visibly used footwear",
  "Items without original packaging",
  "Final-sale or clearance items",
  "Personalised or customised pairs",
];

export default function Returns() {
  return (
    <>
      <PageBanner
        eyebrow="Easy & free"
        title="Returns & exchanges"
        subtitle="Changed your mind or need a different size? You have 30 days to return or exchange — on us."
        image="/banners/mens-shoes.png"
        trail={[{ label: "Returns & Exchanges" }]}
      />

      <section className="bg-bg">
        <div className="container-x py-14 md:py-20">
          {/* highlight band */}
          <div className="mb-14 grid gap-4 sm:grid-cols-3">
            {[
              { Icon: CalendarClock, big: "30 days", small: "To return any order" },
              { Icon: RefreshCw, big: "Free", small: "Prepaid return label" },
              { Icon: CreditCard, big: "5–7 days", small: "Refund to original method" },
            ].map(({ Icon, big, small }) => (
              <div key={big} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ivory text-terra">
                  <Icon size={22} />
                </span>
                <div>
                  <p className="font-heading text-xl font-extrabold text-navy">{big}</p>
                  <p className="text-sm text-ink2">{small}</p>
                </div>
              </div>
            ))}
          </div>

          {/* steps */}
          <Eyebrow className="mb-8">How returns work</Eyebrow>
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

          {/* eligibility */}
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-line bg-white p-7">
              <h3 className="font-heading text-base font-bold text-navy">Eligible for return</h3>
              <ul className="mt-4 space-y-3">
                {ALLOWED.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm text-ink">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-terra/10 text-terra">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-white p-7">
              <h3 className="font-heading text-base font-bold text-navy">Not eligible</h3>
              <ul className="mt-4 space-y-3">
                {NOT_ALLOWED.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm text-ink2">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-navy/5 text-navy/40">
                      <X size={13} strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl bg-navy p-7 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="font-heading text-lg font-bold">Ready to return or exchange?</h3>
              <p className="mt-1 text-sm text-white/60">Start from your account, or reach our team for help.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/account" className="btn btn-accent">Start a return <ArrowRight size={16} /></Link>
              <Link to="/contact" className="btn btn-ghost !border-white/40 !text-white">Contact us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
