import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function StoryPreview() {
  return (
    <div className="grid items-center gap-8 rounded-3xl border border-line bg-ivory p-5 sm:gap-10 sm:p-7 md:p-12 lg:grid-cols-2">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-navy to-[#1c2740]">
        <img src="/products/p2.png" alt="STEPORA story" className="absolute inset-0 h-full w-full rotate-[-3deg] object-contain p-6 drop-shadow-2xl sm:rotate-[-6deg] sm:p-8" />
        <div className="pointer-events-none absolute -left-10 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-terra/20 blur-3xl" />
      </div>
      <div>
        <p className="eyebrow text-terra">Our Story</p>
        <h2 className="display-lg mt-3 text-navy">Every step has a story.</h2>
        <p className="lead mt-4">
          STEPORA was built on a simple belief — that great footwear should move with you, not hold
          you back. We bring together the world's leading brands and our own design philosophy of
          comfort, movement and everyday confidence.
        </p>
        <Link to="/our-story" className="btn btn-primary mt-8 max-sm:w-full max-sm:justify-center">
          Read our story <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
