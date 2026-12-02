import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Lock } from "lucide-react";
import Breadcrumb from "../components/common/Breadcrumb";
import { useCart } from "../context/CartContext";
import { inr, FREE_SHIPPING_OVER, SHIPPING_FEE } from "../utils/format";

export default function Checkout() {
  const cart = useCart();
  const [placed, setPlaced] = useState(false);
  const shipping = cart.subtotal > FREE_SHIPPING_OVER || cart.subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = cart.subtotal + shipping;

  const submit = (e) => {
    e.preventDefault();
    setPlaced(true);
    cart.clear();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (placed) {
    return (
      <div className="container-x py-20 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-terra text-white">
          <Check size={30} />
        </span>
        <h1 className="mt-6 font-heading text-3xl font-extrabold text-navy">Order confirmed</h1>
        <p className="mx-auto mt-3 max-w-md text-ink2">
          Thanks for shopping with STEPORA. This is a demo checkout — no payment was taken and no real
          order was placed. A production build would connect a secure payment provider here.
        </p>
        <Link to="/" className="btn btn-primary mt-8">Back to home</Link>
      </div>
    );
  }

  const field = "h-12 w-full rounded-xl border border-line bg-white px-4 text-sm outline-none focus:border-terra";

  return (
    <div className="container-x py-10 md:py-14">
      <Breadcrumb trail={[{ label: "Bag", to: "/cart" }, { label: "Checkout" }]} />
      <h1 className="mt-5 font-heading text-3xl sm:text-4xl font-extrabold text-navy">Checkout</h1>

      <form onSubmit={submit} className="mt-8 grid gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <fieldset>
            <legend className="font-heading text-lg font-bold text-navy">Contact details</legend>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <input required placeholder="First name" className={field} />
              <input required placeholder="Last name" className={field} />
              <input required type="email" placeholder="Email" className={`${field} sm:col-span-2`} />
              <input required placeholder="Phone" className={`${field} sm:col-span-2`} />
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-heading text-lg font-bold text-navy">Delivery address</legend>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <input required placeholder="Address line 1" className={`${field} sm:col-span-2`} />
              <input placeholder="Address line 2 (optional)" className={`${field} sm:col-span-2`} />
              <input required placeholder="City" className={field} />
              <input required placeholder="Postal code" className={field} />
              <input required placeholder="Country" className={`${field} sm:col-span-2`} />
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-heading text-lg font-bold text-navy">Payment</legend>
            <div className="mt-4 rounded-xl border border-dashed border-line bg-ivory p-5 text-sm text-ink2">
              <p className="flex items-center gap-2 font-semibold text-navy"><Lock size={14} /> Secure payment (demo)</p>
              <p className="mt-2">
                This is a demo. A production build integrates a secure payment provider (Stripe, Razorpay,
                etc.). No card details are collected here.
              </p>
            </div>
          </fieldset>
        </div>

        {/* Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 rounded-2xl border border-line bg-white p-6">
            <h2 className="font-heading text-lg font-bold text-navy">Your order</h2>
            <div className="mt-4 max-h-60 space-y-3 overflow-y-auto">
              {cart.items.map((it) => (
                <div key={it.key} className="flex items-center gap-3">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-line bg-bg">
                    <img src={it.image} alt={it.name} className="h-full w-full object-contain p-1" />
                  </div>
                  <div className="flex-1 text-sm">
                    <p className="font-semibold text-navy">{it.name}</p>
                    <p className="text-xs text-ink2">Size {it.size} · ×{it.qty}</p>
                  </div>
                  <p className="text-sm font-semibold text-navy">{inr(it.price * it.qty)}</p>
                </div>
              ))}
              {cart.items.length === 0 && <p className="text-sm text-ink2">Your bag is empty.</p>}
            </div>
            <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-ink2">Subtotal</dt><dd className="font-semibold text-navy">{inr(cart.subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-ink2">Shipping</dt><dd className="font-semibold text-navy">{shipping === 0 ? "Free" : inr(shipping)}</dd></div>
              <div className="flex justify-between border-t border-line pt-2.5 text-base"><dt className="font-bold text-navy">Total</dt><dd className="font-heading font-extrabold text-navy">{inr(total)}</dd></div>
            </dl>
            <button type="submit" disabled={!cart.items.length} className="btn btn-primary mt-6 w-full disabled:opacity-50">
              Place order
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
