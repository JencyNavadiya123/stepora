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
    <div className="w-full max-w-lg">
      <p className="eyebrow text-terra">The STEPORA edit</p>
      <h3 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Get first access.</h3>
      <p className="mt-3 max-w-md text-sm leading-6 text-ink2">
        New collections, exclusive drops and footwear inspiration — straight to your inbox.
      </p>
      <form
        onSubmit={onSubmit}
        noValidate
        className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:border sm:border-line sm:bg-white sm:p-1.5 sm:shadow-sm sm:transition sm:focus-within:border-terra sm:focus-within:ring-4 sm:focus-within:ring-terra/10"
      >
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status) setStatus(null);
          }}
          placeholder="Enter your email"
          aria-label="Email address"
          className="h-12 w-full rounded-full border border-line bg-white px-5 text-sm text-ink outline-none transition placeholder:text-ink2/70 focus:border-terra focus:ring-4 focus:ring-terra/10 sm:h-11 sm:w-auto sm:min-w-0 sm:flex-1 sm:border-0 sm:bg-transparent sm:px-4 sm:shadow-none sm:focus:border-transparent sm:focus:ring-0"
        />
        <button type="submit" className="btn btn-accent h-12 w-full justify-center max-sm:rounded-full sm:h-11 sm:w-auto sm:shrink-0 !px-4 sm:!px-5">
          Subscribe <ArrowUpRight size={16} />
        </button>
      </form>
      <div className="mt-3 min-h-[1.25rem] text-xs" aria-live="polite">
        {status === "success" && <span className="text-terra">Thanks — you're on the list. ✓</span>}
        {status === "error" && <span className="text-red-500">Please enter a valid email address.</span>}
      </div>
    </div>
  );
}
