const words = [
  "Ceramic Coating",
  "Paint Correction",
  "ECU Tuning",
  "Widebody Kits",
  "Paint Protection Film",
  "Custom Wraps",
  "Air Suspension",
  "Interior Restoration",
];

export default function Marquee() {
  const items = [...words, ...words];
  return (
    <div className="relative border-y border-white/10 bg-graphite py-4 overflow-hidden">
      <div className="marquee-track">
        {items.map((w, i) => (
          <span
            key={i}
            className="display mx-6 flex items-center gap-6 text-2xl text-white/80 whitespace-nowrap"
          >
            {w}
            <span className="text-ember">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
