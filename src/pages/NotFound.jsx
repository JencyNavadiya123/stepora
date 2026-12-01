import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container-x py-28 text-center">
      <p className="font-heading text-7xl font-extrabold text-navy">404</p>
      <h1 className="mt-4 font-heading text-2xl font-bold text-navy">Page not found</h1>
      <p className="mt-2 text-ink2">The page you're looking for doesn't exist or has moved.</p>
      <Link to="/" className="btn btn-primary mt-8">Back to home</Link>
    </div>
  );
}
