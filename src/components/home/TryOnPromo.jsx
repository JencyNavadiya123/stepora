import { Link } from "react-router-dom";
import { Camera, ArrowRight, Sparkles } from "lucide-react";

export default function TryOnPromo() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-navy px-5 py-10 text-white sm:px-7 sm:py-12 md:px-14 md:py-16">
      <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-terra/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-1/3 h-64 w-64 rounded-full bg-champagne/20 blur-3xl" />
      <div className="relative grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em]">
            <Sparkles size={13} className="text-champagne" /> New Feature
          </span>
          <h2 className="display-lg mt-5 !text-white">Try before you step out.</h2>
          <p className="lead mt-4 max-w-md !text-white/70">
            Preview how any STEPORA pair looks with our Virtual Try-On — use your camera or upload a
            photo. For Men, Women and Kids.
          </p>
          <Link to="/try-on" className="btn btn-accent mt-8 max-sm:w-full max-sm:justify-center">
            <Camera size={16} /> Launch Virtual Try-On <ArrowRight size={16} />
          </Link>
          <p className="mt-3 text-xs text-white/50">Prototype preview — camera access is optional and controlled by you.</p>
        </div>
        <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-3xl">
          <div className="absolute inset-0 rounded-3xl border border-white/15 bg-white/5 backdrop-blur" />
          <img src="/products/p6.png" alt="Virtual try-on preview" className="absolute inset-0 h-full w-full rotate-[-3deg] object-contain p-5 drop-shadow-2xl sm:rotate-[-6deg] sm:p-6" />
          <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[0.65rem] font-semibold text-navy">AR Preview</span>
        </div>
      </div>
    </div>
  );
}
