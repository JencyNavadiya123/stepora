import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

// Reusable newsletter subscribe form with client-side validation.
export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const onSubmit = (e) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    setStatus(valid ? "success" : "error");
    if (valid) setEmail("");
  };

  return (
    <div className="w-full max-w-md">
      <h3 className="heading-md text-navy">Get first access.</h3>
      <p className="mt-2 text-ink2">
        New collections, exclusive drops and footwear inspiration — straight to your inbox.
      </p>
      <form onSubmit={onSubmit} noValidate className="mt-4 flex items-center gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status) setStatus(null);
          }}
          placeholder="Enter your email"
          aria-label="Email address"
          className="h-12 flex-1 rounded-full border border-line bg-white px-5 text-sm text-ink outline-none transition-colors placeholder:text-ink2/70 focus:border-terra"
        />
        <button type="submit" className="btn btn-accent h-12">
          Subscribe <ArrowUpRight size={16} />
        </button>
      </form>
      <div className="mt-2 min-h-[1.25rem] text-xs" aria-live="polite">
        {status === "success" && <span className="text-terra">Thanks — you're on the list. ✓</span>}
        {status === "error" && <span className="text-red-500">Please enter a valid email address.</span>}
      </div>
    </div>
  );
}
