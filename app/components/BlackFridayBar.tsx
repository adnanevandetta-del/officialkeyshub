"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BF_PERCENT } from "../lib/promo";
import BfCodeButton from "./BfCodeButton";

// Site-wide Black Friday bar. The root layout renders it while BF_ON is true
// (app/lib/promo.ts); set BF_ON to false to take the sale down. No end date.
// One line on every screen size. The code is blurred until it's tapped; the
// tap reveals it and copies it. The "Black Friday" label links to the deals page.
export default function BlackFridayBar() {
  const pathname = usePathname();

  // Not on the homepage (the sale shows there once, in the bundles section),
  // the deals page itself, or admin.
  if (pathname === "/" || pathname?.startsWith("/admin") || pathname === "/black-friday" || pathname === "/hero-preview") return null;

  return (
    <div className="relative z-[150] bf-bar text-white border-b border-[#f2c94c]/30">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 h-10 flex items-center justify-center gap-2.5 sm:gap-3 whitespace-nowrap text-[12px] sm:text-sm">
        <Link
          href="/black-friday"
          className="bf-gold font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[10.5px] sm:text-xs hover:opacity-90"
        >
          Black Friday
        </Link>
        <span className="h-3.5 w-px bg-white/25" aria-hidden="true" />
        <span className="font-semibold">
          {BF_PERCENT}% off <span className="hidden min-[400px]:inline">every key</span>
        </span>
        <BfCodeButton />
      </div>
    </div>
  );
}
