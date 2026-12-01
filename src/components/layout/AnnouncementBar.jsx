// Infinite horizontal scrolling announcement strip.
const MESSAGES = [
  "Free express shipping over ₹4,999",
  "New Season Collection — Now Live",
  "30-day easy returns",
  "Members get early access to drops",
];

export default function AnnouncementBar() {
  // Duplicate the list so the marquee loops seamlessly (-50% translate).
  const items = [...MESSAGES, ...MESSAGES];

  return (
    <div className="relative z-50 overflow-hidden bg-navy py-2 text-white">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {items.map((m, i) => (
          <span
            key={i}
            className="mx-6 inline-flex items-center gap-6 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-white/80"
          >
            {m}
            <span className="text-terra">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
