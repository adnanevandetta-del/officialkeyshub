import Image from "next/image";
import Link from "next/link";
import { getProductBoxImage } from "../lib/productImage";

// Hero visual: a modern open laptop whose desktop shows the featured product
// boxes and an "activated" notice, so the picture says what the buyer gets: a
// PC activated with a genuine Microsoft license. Drawn in HTML/CSS (no photo),
// so it's sharp at any size and costs almost nothing to load. The wallpaper and
// taskbar are our own simple shapes, not copies of Microsoft's artwork.

export interface LaptopItem {
  name: string;
  slug: string;
}

export default function LaptopShowcase({ items }: { items: LaptopItem[] }) {
  return (
    <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[480px] lg:max-w-[560px]">
      {/* soft light behind the laptop */}
      <div aria-hidden="true" className="absolute -inset-x-6 -top-6 bottom-4 rounded-[50%] bg-[radial-gradient(closest-side,#cfe5ff,transparent)]" />
      <div aria-hidden="true" className="absolute left-1/2 top-[44%] h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#e3611f]/30" />

      {/* screen */}
      <div className="relative mx-[5%] rounded-t-[14px] sm:rounded-t-[18px] bg-[#0d1424] p-[6px] sm:p-[9px] pb-[10px] sm:pb-[14px] shadow-[0_30px_60px_-28px_rgba(11,31,58,0.65)] ring-1 ring-black/40">
        <div aria-hidden="true" className="absolute left-1/2 top-[2px] sm:top-[3px] h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-slate-600" />

        <div className="relative overflow-hidden rounded-[6px] sm:rounded-[8px] bg-[radial-gradient(120%_90%_at_70%_10%,#3b8cff_0%,#1659c7_38%,#0a2f7a_72%,#071b4a_100%)]">
          {/* soft light streaks on the wallpaper */}
          <div aria-hidden="true" className="pointer-events-none absolute -left-[20%] top-[30%] h-[70%] w-[90%] rotate-[-18deg] rounded-[50%] bg-white/10 blur-2xl" />
          <div aria-hidden="true" className="pointer-events-none absolute right-[-10%] top-[-20%] h-[60%] w-[60%] rounded-full bg-[#7cc4ff]/25 blur-2xl" />

          {/* the three featured product boxes */}
          <div className="relative grid grid-cols-3 items-end gap-2 sm:gap-4 px-4 pt-4 sm:px-8 sm:pt-7">
            {items.map((it) => (
              <Link key={it.slug} href={`/products/${it.slug}`} aria-label={it.name} className="group flex justify-center">
                <Image
                  src={getProductBoxImage(it.name)}
                  alt={`${it.name} box`}
                  width={564}
                  height={780}
                  unoptimized
                  priority
                  className="h-[78px] sm:h-[116px] lg:h-[136px] w-auto drop-shadow-[0_12px_14px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.03]"
                />
              </Link>
            ))}
          </div>

          {/* activation notice */}
          <div className="relative mx-auto mt-3 mb-2.5 sm:mt-5 sm:mb-4 w-[86%] rounded-md sm:rounded-lg bg-white/95 px-2.5 py-1.5 sm:px-3.5 sm:py-2.5 shadow-[0_10px_24px_-10px_rgba(0,0,0,0.5)] ring-1 ring-white/60">
            <div className="flex items-center gap-2 sm:gap-2.5">
              <span className="flex h-5 w-5 sm:h-7 sm:w-7 flex-shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3 sm:h-4 sm:w-4" aria-hidden="true">
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
              </span>
              <span className="text-[10px] sm:text-[14px] font-extrabold leading-tight text-[#0b1f3a]">Windows is activated</span>
            </div>
          </div>

          {/* taskbar (plain generic shapes) */}
          <div aria-hidden="true" className="relative flex items-center justify-center gap-1.5 sm:gap-2 border-t border-white/10 bg-[#0b1630]/70 px-2 py-1 sm:py-1.5">
            <span className="h-2 w-2 sm:h-3 sm:w-3 rounded-[3px] bg-white/40" />
            <span className="h-2 w-2 sm:h-3 sm:w-3 rounded-[3px] bg-white/40" />
            <span className="h-2 w-2 sm:h-3 sm:w-3 rounded-[3px] bg-white/40" />
            <span className="h-2 w-2 sm:h-3 sm:w-3 rounded-[3px] bg-white/40" />
            <span className="h-2 w-2 sm:h-3 sm:w-3 rounded-[3px] bg-white/40" />
            <span className="absolute right-2 text-[6.5px] sm:text-[9px] font-semibold text-white/70">9:41</span>
          </div>
        </div>
      </div>

      {/* keyboard deck, seen from slightly above */}
      <div aria-hidden="true" className="relative -mt-px">
        <div
          className="relative w-full aspect-[100/24] bg-[linear-gradient(180deg,#d9dee6_0%,#eef1f5_18%,#e2e6ec_100%)]"
          style={{ clipPath: "polygon(4.5% 0, 95.5% 0, 100% 100%, 0 100%)" }}
        >
          {/* hinge shadow */}
          <div className="absolute inset-x-0 top-0 h-[7%] bg-gradient-to-b from-black/25 to-transparent" />
          {/* keys */}
          <div
            className="absolute left-[11%] right-[11%] top-[11%] h-[50%] flex flex-col gap-[3.5%]"
            style={{ clipPath: "polygon(1.5% 0, 98.5% 0, 100% 100%, 0 100%)" }}
          >
            {[14, 14, 13, 12].map((n, r) => (
              <div key={r} className="flex flex-1 gap-[0.9%]">
                {Array.from({ length: n }).map((_, k) => {
                  const wide = (r === 2 && k === n - 1) || (r === 3 && (k === 0 || k === n - 1));
                  return <span key={k} className="rounded-[2px] bg-[#2b3240]" style={{ flex: wide ? 1.7 : 1 }} />;
                })}
              </div>
            ))}
            <div className="flex flex-1 gap-[0.9%]">
              {[1, 1, 1, 6, 1, 1, 1].map((w, k) => (
                <span key={k} className="rounded-[2px] bg-[#2b3240]" style={{ flex: w }} />
              ))}
            </div>
          </div>
          {/* trackpad */}
          <div className="absolute left-1/2 top-[68%] h-[24%] w-[30%] -translate-x-1/2 rounded-[4px] bg-[linear-gradient(180deg,#d0d5dd,#dde1e7)] ring-1 ring-black/10" />
        </div>
        {/* front edge */}
        <div className="h-[5px] sm:h-[7px] w-full rounded-b-[10px] sm:rounded-b-[14px] bg-[linear-gradient(180deg,#c3cbd7,#9aa5b5)] shadow-[0_14px_24px_-12px_rgba(11,31,58,0.55)]" />
      </div>
    </div>
  );
}
