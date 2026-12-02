import { Link } from "react-router-dom";
import { User, Package, Heart, MapPin, LogIn } from "lucide-react";
import Breadcrumb from "../components/common/Breadcrumb";

const TILES = [
  { Icon: Package, title: "Orders", text: "Track and manage your orders", to: "/" },
  { Icon: Heart, title: "Wishlist", text: "Your saved styles", to: "/wishlist" },
  { Icon: MapPin, title: "Addresses", text: "Manage delivery addresses", to: "/" },
  { Icon: User, title: "Profile", text: "Your details and preferences", to: "/" },
];

export default function Account() {
  return (
    <div className="container-x py-10 md:py-14">
      <Breadcrumb trail={[{ label: "Account" }]} />
      <h1 className="mt-5 font-heading text-3xl sm:text-4xl font-extrabold text-navy">My account</h1>

      <div className="mt-8 flex flex-col items-start gap-6 rounded-3xl border border-line bg-navy p-8 text-white md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-heading text-xl font-bold">Welcome to STEPORA</p>
          <p className="mt-1 text-sm text-white/70">Sign in to track orders, save styles and check out faster.</p>
        </div>
        <button className="btn btn-accent"><LogIn size={16} /> Sign in / Register</button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TILES.map(({ Icon, title, text, to }) => (
          <Link key={title} to={to} className="rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
            <Icon size={22} className="text-terra" />
            <h3 className="mt-3 font-heading font-bold text-navy">{title}</h3>
            <p className="mt-1 text-sm text-ink2">{text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
