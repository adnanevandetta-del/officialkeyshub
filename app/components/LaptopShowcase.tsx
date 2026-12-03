import Image from "next/image";
import Link from "next/link";
import { getProductBoxImage } from "../lib/productImage";
import { currentPrice } from "./PriceTag";

// Hero visual: a modern open laptop whose screen shows the store with the
// featured products. Built from plain HTML/CSS (no photo), so it's sharp at any
// size and costs almost nothing to load. Prices come from the catalog.

export interface LaptopItem {
  name: string;
  short: string;
  slug: string;
  price: string;
  badge?: string;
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
        <div className="overflow-hidden rounded-[6px] sm:rounded-[8px] bg-white">
          {/* mini browser bar */}
          <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-2 py-1.5 sm:px-3 sm:py-2">
            <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#ff5f57]" />
            <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#febc2e]" />
            <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#28c840]" />
            <span className="ml-2 flex-1 truncate rounded-full bg-white px-2 py-0.5 text-[8px] sm:text-[10px] text-slate-500 ring-1 ring-slate-200">
              officialkeyshub.com
            </span>
          </div>
          {/* the three featured products */}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 bg-[linear-gradient(180deg,#f6faff,#eaf3ff)] p-2 sm:p-3.5">
            {items.map((it) => (
              <Link
                key={it.slug}
                href={`/products/${it.slug}`}
                className="group relative flex flex-col items-center rounded-md sm:rounded-lg bg-white px-1 pb-1.5 pt-2 sm:px-2 sm:pb-2.5 sm:pt-3 text-center shadow-[0_6px_14px_-10px_rgba(11,31,58,0.5)] ring-1 ring-slate-200/80 transition-transform hover:-translate-y-0.5"
              >
                {it.badge && (
                  <span className="absolute left-1 top-1 rounded-full bg-[#e3611f] px-1.5 text-[7px] sm:text-[9px] font-bold leading-[1.6] text-white">{it.badge}</span>
                )}
                <Image
                  src={getProductBoxImage(it.name)}
                  alt={`${it.name} box`}
                  width={564}
                  height={780}
                  unoptimized
                  priority
                  className="h-[54px] sm:h-[78px] lg:h-[92px] w-auto drop-shadow-[0_6px_8px_rgba(2,40,80,0.25)] transition-transform group-hover:scale-105"
                />
                <span className="mt-1.5 line-clamp-1 text-[8.5px] sm:text-[11px] lg:text-xs font-bold leading-tight text-[#0b1f3a]">{it.short}</span>
                <span className="text-[9.5px] sm:text-[13px] lg:text-sm font-extrabold tabular-nums text-[#0b1f3a]">{currentPrice(it.price)}</span>
                <span className="mt-1 w-full rounded sm:rounded-md bg-emerald-600 py-[2px] sm:py-1 text-[7.5px] sm:text-[10px] font-bold text-white">Buy now</span>
              </Link>
            ))}
          </div>
          <p aria-hidden="true" className="border-t border-slate-200 bg-white py-1 sm:py-1.5 text-center text-[7.5px] sm:text-[10px] font-semibold text-slate-500">
            Emailed after payment · 30-day money-back
          </p>
        </div>
      </div>

      {/* base */}
      <div aria-hidden="true" className="relative">
        <div className="mx-auto h-[9px] sm:h-[13px] w-full rounded-b-[10px] sm:rounded-b-[14px] bg-[linear-gradient(180deg,#e9edf3,#c3cbd7_60%,#9aa5b5)] shadow-[0_14px_24px_-12px_rgba(11,31,58,0.55)]" />
        <div className="absolute left-1/2 top-0 h-[4px] sm:h-[6px] w-[18%] -translate-x-1/2 rounded-b-md bg-[#aeb7c4]" />
      </div>
    </div>
  );
}
