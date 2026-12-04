import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, X, ShoppingBag, ArrowRight, Tag, Check } from "lucide-react";
import Breadcrumb from "../components/common/Breadcrumb";
import { useCart } from "../context/CartContext";
import { inr, FREE_SHIPPING_OVER, SHIPPING_FEE } from "../utils/format";

// Demo coupon codes — percentage off the subtotal
const COUPONS = {
  STEPORA10: { off: 0.1, label: "10% off" },
  WELCOME15: { off: 0.15, label: "15% off your first order" },
  RUN20: { off: 0.2, label: "20% off running styles" },
};

export default function Cart() {
  const cart = useCart();
  const navigate = useNavigate();

  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(null); // { code, off, label }
  const [error, setError] = useState("");

  const applyCoupon = (e) => {
    e.preventDefault();
    const key = code.trim().toUpperCase();
    if (!key) return;
    const found = COUPONS[key];
    if (found) {
      setApplied({ code: key, ...found });
      setError("");
      setCode("");
    } else {
      setApplied(null);
      setError("That code isn't valid. Try STEPORA10.");
    }
  };

  const shipping = cart.subtotal > FREE_SHIPPING_OVER || cart.subtotal === 0 ? 0 : SHIPPING_FEE;
  const discount = applied ? Math.round(cart.subtotal * applied.off) : 0;
  const total = Math.max(0, cart.subtotal - discount) + shipping;

  return (
    <div className="container-x py-10 md:py-14">
      <Breadcrumb trail={[{ label: "Shopping Bag" }]} />
      <h1 className="mt-5 font-heading text-3xl sm:text-4xl font-extrabold text-navy">Shopping bag</h1>

      {cart.items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-line bg-white py-20 text-center">
          <ShoppingBag size={40} className="mx-auto text-ink2/50" />
          <p className="mt-4 font-heading text-lg font-bold text-navy">Your bag is empty</p>
          <p className="mt-1 text-sm text-ink2">Looks like you haven't added anything yet.</p>
          <Link to="/men" className="btn btn-primary mt-6">Start shopping <ArrowRight size={16} /></Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            <div className="divide-y divide-line rounded-2xl border border-line bg-white">
              {cart.items.map((it) => (
                <div key={it.key} className="flex gap-3 p-4 sm:gap-4 md:p-5">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-line bg-bg sm:h-24 sm:w-24">
                    <img src={it.image} alt={it.name} className="h-full w-full object-contain p-1.5" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-[0.7rem] font-semibold uppercase tracking-wider text-ink2">{it.brandName}</p>
                        <p className="truncate font-heading text-sm font-bold text-navy">{it.name}</p>
                        <p className="mt-0.5 truncate text-xs text-ink2">Size {it.size} · {it.color}</p>
                      </div>
                      <button onClick={() => cart.remove(it.key)} aria-label="Remove" className="-mr-1 shrink-0 p-1 text-ink2 hover:text-terra">
                        <X size={18} />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2 pt-1">
                      <div className="flex shrink-0 items-center rounded-full border border-line">
                        <button onClick={() => cart.setQty(it.key, it.qty - 1)} aria-label="Decrease quantity" className="grid h-8 w-8 place-items-center text-ink hover:text-terra"><Minus size={14} /></button>
                        <span className="w-8 text-center text-sm font-semibold">{it.qty}</span>
                        <button onClick={() => cart.setQty(it.key, it.qty + 1)} aria-label="Increase quantity" className="grid h-8 w-8 place-items-center text-ink hover:text-terra"><Plus size={14} /></button>
                      </div>
                      <p className="whitespace-nowrap font-heading font-bold text-navy">{inr(it.price * it.qty)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={cart.clear} className="mt-4 text-sm font-semibold text-ink2 hover:text-terra">Clear bag</button>
          </div>

          {/* Summary */}
          <div className="min-w-0 lg:col-span-4">
            <div className="rounded-2xl border border-line bg-white p-5 sm:p-6 lg:sticky lg:top-28">
              <h2 className="font-heading text-lg font-bold text-navy">Order summary</h2>
              {/* Coupon card */}
              <div className="mt-5 rounded-xl border border-dashed border-champagne/60 bg-ivory/60 p-4">
                {applied ? (
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-terra/10 text-terra">
                        <Check size={15} strokeWidth={3} />
                      </span>
                      <div>
                        <p className="font-heading text-sm font-bold text-navy">Code {applied.code} applied</p>
                        <p className="text-xs text-ink2">{applied.label}</p>
                      </div>
                    </div>
                    <button onClick={() => setApplied(null)} className="text-xs font-semibold text-ink2 hover:text-terra">Remove</button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink2">
                      <Tag size={14} className="text-terra" /> Have a coupon?
                    </div>
                    <form onSubmit={applyCoupon} className="mt-3 flex flex-col gap-2 min-[380px]:flex-row">
                      <input
                        value={code}
                        onChange={(e) => { setCode(e.target.value); setError(""); }}
                        placeholder="Enter code"
                        className="h-10 min-w-0 flex-1 rounded-lg border border-line bg-white px-3 text-sm uppercase tracking-wider text-navy outline-none placeholder:normal-case placeholder:tracking-normal placeholder:text-ink2/60 focus:border-terra"
                      />
                      <button type="submit" className="h-10 shrink-0 rounded-lg bg-navy px-4 text-sm font-semibold text-white transition-colors hover:bg-terra">Apply</button>
                    </form>
                    {error && <p className="mt-2 text-xs font-medium text-terra">{error}</p>}
                    <p className="mt-2 text-[0.7rem] text-ink2">Try <button type="button" onClick={() => setCode("STEPORA10")} className="font-semibold text-terra hover:underline">STEPORA10</button> for 10% off.</p>
                  </>
                )}
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between gap-3"><dt className="text-ink2">Subtotal</dt><dd className="whitespace-nowrap font-semibold text-navy">{inr(cart.subtotal)}</dd></div>
                {discount > 0 && (
                  <div className="flex justify-between gap-3"><dt className="min-w-0 truncate text-ink2">Discount{applied ? ` (${applied.code})` : ""}</dt><dd className="whitespace-nowrap font-semibold text-terra">−{inr(discount)}</dd></div>
                )}
                <div className="flex justify-between gap-3"><dt className="text-ink2">Shipping</dt><dd className="whitespace-nowrap font-semibold text-navy">{shipping === 0 ? "Free" : inr(shipping)}</dd></div>
                <div className="flex justify-between gap-3 border-t border-line pt-3 text-base"><dt className="font-bold text-navy">Total</dt><dd className="whitespace-nowrap font-heading font-extrabold text-navy">{inr(total)}</dd></div>
              </dl>
              <button onClick={() => navigate("/checkout")} className="btn btn-primary mt-6 w-full">Checkout <ArrowRight size={16} /></button>
              <Link to="/men" className="mt-3 block text-center text-sm font-semibold text-ink2 hover:text-terra">Continue shopping</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
