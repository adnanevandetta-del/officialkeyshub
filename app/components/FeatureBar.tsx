// Slim benefits strip between the navbar and the billboard. It separates the
// two visually and doubles as a trust bar — the copy carries high-intent
// keywords (lifetime licenses, delivery in minutes, money-back, support) that
// help conversion and SEO. Compact single-line items on a continuous,
// auto-scrolling marquee (pauses on hover / for reduced-motion users).

import Link from "next/link";
import BfCodeButton from "./BfCodeButton";
import { HEADER_THEME } from "../lib/headerTheme";
import { getProductByName } from "../lib/blogAds";
import { BF_PERCENT, bfPrice, blackFridayActive } from "../lib/promo";

const items = [
  { icon: "fas fa-bolt", title: "Email Delivery in Minutes", short: "Delivered in minutes" },
  { icon: "fas fa-infinity", title: "Lifetime Licenses", short: "Lifetime" },
  { icon: "fas fa-lock", title: "Secure Payments", short: "Secure pay" },
  { icon: "fab fa-bitcoin", title: "Crypto Payments Accepted", short: "Crypto OK" },
  { icon: "fas fa-tags", title: "Save up to 15% on Bundles", short: "Bundle savings" },
  { icon: "fas fa-shield-halved", title: "30-Day Money-Back Guarantee", short: "30-day refund" },
  { icon: "fas fa-headset", title: "24/7 Support", short: "24/7 support" },
];

// short = the label shown on phones (full title from sm up).
type Item = { icon: string; title: string; short?: string };

function Item({ icon, title }: Item) {
  return (
    <div className="flex items-center gap-1 md:gap-1.5 flex-shrink-0 whitespace-nowrap rounded-full border border-white/30 bg-white/10 px-2 md:px-2.5 py-0.5 transition-transform duration-200 hover:scale-105">
      <i className={`${icon} text-[9px] md:text-[11px] text-white`}></i>
      <span className="text-[10px] md:text-[11px] font-bold text-white">
        {title}
      </span>
    </div>
  );
}

// While the Black Friday sale is on, the strip is a compact scrolling shelf of
// hot products (icon, short name, sale price, regular price struck through),
// with the Black Friday offer repeated between them. Every price comes from
// the catalog, so it matches the product page and checkout. Pauses on hover.
const HOT: { name: string; short: string; icon: string; color: string }[] = [
  { name: "Windows 11 Pro", short: "Win 11 Pro", icon: "fab fa-windows", color: "bg-[#0067b8]" },
  { name: "Office 2024 Professional Plus", short: "Office 2024 Pro Plus", icon: "fas fa-file-word", color: "bg-[#e3611f]" },
  { name: "Windows 11 Pro + Office 2024 Pro Plus Bundle", short: "Win 11 + Office 2024", icon: "fas fa-box-open", color: "bg-[#7c3aed]" },
  { name: "Windows 11 Home", short: "Win 11 Home", icon: "fab fa-windows", color: "bg-[#0a78d6]" },
  { name: "Office Home 2024", short: "Office Home 2024", icon: "fas fa-file-word", color: "bg-[#cf4f14]" },
  { name: "Windows Server 2025 Standard", short: "Server 2025", icon: "fas fa-server", color: "bg-[#4f46e5]" },
  { name: "Visio Professional 2024", short: "Visio 2024", icon: "fas fa-diagram-project", color: "bg-[#2563eb]" },
  { name: "Project Professional 2024", short: "Project 2024", icon: "fas fa-list-check", color: "bg-[#15803d]" },
  { name: "SQL Server 2022 Standard", short: "SQL Server 2022", icon: "fas fa-database", color: "bg-[#b91c1c]" },
  { name: "Windows 10 Pro", short: "Win 10 Pro", icon: "fab fa-windows", color: "bg-[#0058a3]" },
];

type Chip =
  | { kind: "bf" }
  | { kind: "product"; short: string; slug: string; icon: string; color: string; price: string; was: string };

const money = (p: string) => "$" + (parseFloat(p.replace(/[^0-9.]/g, "")) || 0).toFixed(2);

function BlackFridayStrip() {
  const products: Chip[] = HOT.flatMap((h) => {
    const p = getProductByName(h.name);
    if (!p || p.outOfStock) return [];
    return [{ kind: "product" as const, short: h.short, slug: p.slug, icon: h.icon, color: h.color, price: money(bfPrice(p.price)), was: money(p.price) }];
  });
  // Black Friday chip, then a run of products, repeated.
  const mixed: Chip[] = [];
  products.forEach((c, i) => {
    if (i % 4 === 0) mixed.push({ kind: "bf" });
    mixed.push(c);
  });
  const loop = [...mixed, ...mixed];

  return (
    <div className="group relative overflow-hidden border-b border-[#004e8c] bg-[linear-gradient(90deg,#0a4a9e_0%,#0067b8_50%,#0a4a9e_100%)]">
      <div className="py-1.5">
        <div className="flex w-max items-center gap-2 md:gap-2.5 okh-feat-marquee [animation-duration:70s]">
          {loop.map((c, i) => {
            const dup = i >= mixed.length;
            if (c.kind === "bf")
              return (
                <div
                  key={i}
                  aria-hidden={dup || undefined}
                  className="flex flex-shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#0d1017] py-0.5 pl-2.5 pr-0.5 ring-1 ring-[#f2c94c]/40"
                >
                  <span className="bf-gold text-[9.5px] md:text-[10.5px] font-extrabold uppercase tracking-[0.14em]">Black Friday</span>
                  <span className="text-[10px] md:text-[11px] font-semibold text-white">{BF_PERCENT}% off</span>
                  {dup ? (
                    <span className="inline-flex h-6 items-center rounded-md border border-emerald-400/60 bg-emerald-500/15 px-2 font-mono text-[11px] font-bold text-emerald-300">
                      <span className="blur-[4px] select-none">XXXX</span>
                    </span>
                  ) : (
                    <BfCodeButton className="h-6 px-2 text-[11px]" />
                  )}
                </div>
              );
            return (
              <Link
                key={i}
                href={`/products/${c.slug}`}
                aria-hidden={dup || undefined}
                tabIndex={dup ? -1 : undefined}
                className="flex flex-shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white py-[3px] pl-[3px] pr-3 shadow-[0_2px_6px_-2px_rgba(0,0,0,0.35)] hover:bg-sky-50 transition-colors"
              >
                <span className={`flex h-5 w-5 md:h-[22px] md:w-[22px] items-center justify-center rounded-full ${c.color}`}>
                  <i className={`${c.icon} text-[8px] md:text-[9px] text-white`} aria-hidden="true"></i>
                </span>
                <span className="text-[10.5px] md:text-[12px] font-bold text-[#0b1f3a]">{c.short}</span>
                <span className="text-[10.5px] md:text-[12px] font-extrabold tabular-nums text-[#0067b8]">{c.price}</span>
                <span className="hidden sm:inline text-[10px] md:text-[11px] tabular-nums text-slate-400 line-through">
                  <span className="sr-only">Regular price </span>
                  {c.was}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function FeatureBar() {
  if (blackFridayActive()) return <BlackFridayStrip />;

  // Seven unique items already overfill a wide viewport, so a single duplicate
  // is enough for a seamless -50% loop (no visible repeat on screen at once).
  const loop = [...items, ...items];

  return (
    <div
      className="group relative border-b border-white/10 overflow-hidden"
      style={{ backgroundColor: HEADER_THEME.strip }}
    >

      <div className="py-1.5">
        <div className="flex w-max gap-4 md:gap-6 okh-feat-marquee">
          {loop.map((it, i) => (
            <Item key={`${it.title}-${i}`} {...it} />
          ))}
        </div>
      </div>
    </div>
  );
}
