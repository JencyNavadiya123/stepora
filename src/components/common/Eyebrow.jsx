// Shared section label: optional index + terracotta rule + eyebrow text.
export default function Eyebrow({ children, index, className = "" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {index && <span className="font-heading text-xs font-extrabold tracking-wider text-terra">{index}</span>}
      <span className="h-px w-8 bg-terra" />
      <p className="eyebrow text-terra">{children}</p>
    </div>
  );
}
