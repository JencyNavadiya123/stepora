import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, X, ShoppingBag, ArrowRight } from "lucide-react";
import Breadcrumb from "../components/common/Breadcrumb";
import { useCart } from "../context/CartContext";
import { inr, FREE_SHIPPING_OVER, SHIPPING_FEE } from "../utils/format";

export default function Cart() {
  const cart = useCart();
  const navigate = useNavigate();
  const shipping = cart.subtotal > FREE_SHIPPING_OVER || cart.subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = cart.subtotal + shipping;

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
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="divide-y divide-line rounded-2xl border border-line bg-white">
              {cart.items.map((it) => (
                <div key={it.key} className="flex gap-4 p-4 md:p-5">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-line bg-bg">
                    <img src={it.image} alt={it.name} className="h-full w-full object-contain p-1.5" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-ink2">{it.brandName}</p>
                        <p className="font-heading text-sm font-bold text-navy">{it.name}</p>
                        <p className="mt-0.5 text-xs text-ink2">Size {it.size} · {it.color}</p>
                      </div>
                      <button onClick={() => cart.remove(it.key)} aria-label="Remove" className="text-ink2 hover:text-terra">
                        <X size={18} />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center rounded-full border border-line">
                        <button onClick={() => cart.setQty(it.key, it.qty - 1)} className="grid h-8 w-8 place-items-center text-ink hover:text-terra"><Minus size={14} /></button>
                        <span className="w-8 text-center text-sm font-semibold">{it.qty}</span>
                        <button onClick={() => cart.setQty(it.key, it.qty + 1)} className="grid h-8 w-8 place-items-center text-ink hover:text-terra"><Plus size={14} /></button>
                      </div>
                      <p className="font-heading font-bold text-navy">{inr(it.price * it.qty)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={cart.clear} className="mt-4 text-sm font-semibold text-ink2 hover:text-terra">Clear bag</button>
          </div>

          {/* Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 rounded-2xl border border-line bg-white p-6">
              <h2 className="font-heading text-lg font-bold text-navy">Order summary</h2>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-ink2">Subtotal</dt><dd className="font-semibold text-navy">{inr(cart.subtotal)}</dd></div>
                <div className="flex justify-between"><dt className="text-ink2">Shipping</dt><dd className="font-semibold text-navy">{shipping === 0 ? "Free" : inr(shipping)}</dd></div>
                <div className="flex justify-between border-t border-line pt-3 text-base"><dt className="font-bold text-navy">Total</dt><dd className="font-heading font-extrabold text-navy">{inr(total)}</dd></div>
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
