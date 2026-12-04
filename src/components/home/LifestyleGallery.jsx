import { Camera } from "lucide-react";

const IMAGES = ["/products/p3.png", "/products/p6.png", "/products/p10.png", "/products/p7.png", "/products/p8.png", "/products/p5.png"];

export default function LifestyleGallery() {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
      {IMAGES.map((src, i) => (
        <a
          key={i}
          href="#"
          className="group relative aspect-square overflow-hidden rounded-2xl border border-line bg-ivory"
        >
          <img src={src} alt="STEPORA lifestyle" className="h-full w-full object-contain p-2.5 transition-transform duration-500 group-hover:scale-110 sm:p-3" />
          <span className="absolute inset-0 grid place-items-center bg-navy/0 text-white opacity-0 transition-all duration-300 group-hover:bg-navy/40 group-hover:opacity-100">
            <Camera size={22} />
          </span>
        </a>
      ))}
    </div>
  );
}
