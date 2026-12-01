export default function Section({ children, className = "", tone = "bg" }) {
  const toneClass = tone === "white" ? "bg-white" : tone === "ivory" ? "bg-ivory" : "bg-bg";
  return (
    <section className={`${toneClass} py-16 md:py-24 ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}
