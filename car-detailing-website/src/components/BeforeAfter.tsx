import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import CarSilhouette from "./CarSilhouette";

export default function BeforeAfter() {
  const [value, setValue] = useState(50);

  return (
    <div className="relative mx-auto w-full max-w-4xl select-none">
      <div className="relative aspect-[16/8] overflow-hidden rounded-2xl border border-white/10 bg-graphite">
        <div className="absolute inset-0 grid-overlay opacity-30" />

        <div className="absolute inset-0 flex items-center justify-center p-10 grayscale contrast-75 brightness-75">
          <CarSilhouette className="w-full opacity-70" />
          <span className="absolute left-5 top-5 rounded-md bg-black/60 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white/80">
            Before
          </span>
        </div>

        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden p-10"
          style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-ember/10 via-transparent to-electric/10" />
          <CarSilhouette className="w-full drop-shadow-[0_0_50px_rgba(255,182,72,0.45)]" />
          <span className="absolute left-5 top-5 rounded-md bg-gradient-to-r from-ember to-amber px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink">
            After
          </span>
        </div>

        <div
          className="absolute inset-y-0 z-10 flex w-0.5 -translate-x-1/2 flex-col items-center bg-white/70"
          style={{ left: `${value}%` }}
        >
          <span className="absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lg">
            <MoveHorizontal size={18} />
          </span>
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="absolute inset-x-0 bottom-3 mx-auto h-10 w-[92%] cursor-pointer opacity-0"
        aria-label="Compare before and after"
      />
    </div>
  );
}
