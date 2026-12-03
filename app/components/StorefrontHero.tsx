import Image from "next/image";
import Link from "next/link";
import { catalog, type CatalogCategory } from "../lib/catalog";
import { getProductByName } from "../lib/blogAds";
import { getProductBoxImage } from "../lib/productImage";
import LineIcon from "./LineIcon";
import PriceTag, { currentPrice } from "./PriceTag";
import AddToCartButton from "./AddToCartButton";
import LaptopShowcase from "./LaptopShowcase";

// Homepage top: a clean, product-first storefront. Intro + quick category
// links, "Shop by category", three featured products and a short trust strip.
// Every price comes from the catalog (sale price while the sale runs), so it
// always matches the product page, cart and checkout.
// Colours: emerald = buy actions, Microsoft blue = links, Office orange = accent.

const NAV: { label: string; href: string }[] = [
  { label: "Windows", href: "/products#windows" },
  { label: "Office", href: "/products#office" },
  { label: "Server", href: "/products#server" },
  { label: "Visio", href: "/products#visio" },
  { label: "Project", href: "/products#project" },
  { label: "SQL Server", href: "/products#sql" },
  { label: "Bundles", href: "/products#bundles" },
  { label: "Support", href: "/faq" },
];

// "Shop by category": no pictures, just each category's most popular picks with
// the price a buyer pays today, so people can jump straight to a product.
const CATEGORIES: { cat: CatalogCategory; title: string; accent: string; tint: string; picks: string[] }[] = [
  { cat: "windows", title: "Windows", accent: "text-[#0067b8]", tint: "bg-[#eaf4ff]", picks: ["Windows 11 Pro", "Windows 11 Home", "Windows 10 Pro"] },
  { cat: "office", title: "Microsoft Office", accent: "text-[#e3611f]", tint: "bg-[#fff1ea]", picks: ["Office 2024 Professional Plus", "Office Home 2024", "Office 2021 Professional Plus"] },
  { cat: "server", title: "Windows Server", accent: "text-[#4f46e5]", tint: "bg-[#eef1ff]", picks: ["Windows Server 2025 Standard", "Windows Server 2022 Standard", "Windows Server 2019 Standard"] },
];

// Simple line glyphs for the category headers (drawn here, not brand logos).
function CategoryGlyph({ cat, className = "" }: { cat: CatalogCategory; className?: string }) {
  const common = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className, "aria-hidden": true };
  if (cat === "office")
    return (
      <svg {...common}>
        <path d="M7 3.5h7l4 4v13H7z" />
        <path d="M14 3.5v4h4M10 12h5M10 15.5h5" />
      </svg>
    );
  if (cat === "server")
    return (
      <svg {...common}>
        <rect x="4" y="4" width="16" height="6.5" rx="1.5" />
        <rect x="4" y="13.5" width="16" height="6.5" rx="1.5" />
        <path d="M8 7.25h.01M8 16.75h.01M12 7.25h4M12 16.75h4" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect x="3.5" y="5" width="17" height="11.5" rx="1.5" />
      <path d="M9 20h6M12 16.5V20" />
    </svg>
  );
}

const FEATURED = [
  "Windows 11 Pro",
  "Office 2024 Professional Plus",
  "Windows 11 Pro + Office 2024 Pro Plus Bundle",
];

const TRUST: { icon: "mail" | "refund" | "lock" | "shieldCheck"; title: string; sub: string }[] = [
  { icon: "mail", title: "Emailed after payment", sub: "Usually within minutes" },
  { icon: "lock", title: "Secure checkout", sub: "Card or PayPal, or USDT" },
  { icon: "refund", title: "30-day money-back", sub: "If a key won't activate" },
  { icon: "shieldCheck", title: "Lifetime license", sub: "Pay once, no subscription" },
];

export default function StorefrontHero() {
  const featured = FEATURED.map((n) => getProductByName(n)).filter(Boolean) as NonNullable<ReturnType<typeof getProductByName>>[];
  const bundle = featured.find((p) => p.category === "bundles");

  return (
    <section className="relative bg-white">
      {/* quick category links */}
      <nav aria-label="Shop by category" className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex flex-wrap justify-center gap-x-0.5 sm:gap-x-1 gap-y-0.5 py-2">
            {NAV.map((n) => (
              <li key={n.label} className="flex-shrink-0">
                <Link
                  href={n.href}
                  className="inline-flex items-center rounded-lg px-2.5 sm:px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-sky-50 hover:text-[#0067b8] transition-colors"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* intro */}
      <div data-hero className="relative overflow-hidden bg-[linear-gradient(115deg,#ffffff_0%,#ffffff_45%,#eef6ff_75%,#e2efff_100%)]">
        <div className="max-w-7xl mx-auto px-4 pt-8 pb-10 sm:pt-12 lg:py-16 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-6 items-center">
          <div className="text-center lg:text-left">
            <p className="text-[#e3611f] text-xs sm:text-sm font-bold uppercase tracking-[0.14em]">Windows · Office · Server licenses</p>
            <h1 className="okh-wordmark mt-3 text-[2.15rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.03em] text-[#0b1f3a]">
              Power your PC with the right Microsoft software
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0">
              Lifetime license keys for one PC, emailed after payment. Activate on Microsoft&apos;s servers, with a 30-day money-back guarantee.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-extrabold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 shadow-[0_14px_28px_-14px_rgba(5,150,105,0.85)] transition-colors"
              >
                Browse products <LineIcon name="arrowRight" className="h-4 w-4" />
              </Link>
              {bundle && (
                <Link
                  href={`/products/${bundle.slug}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-[#0067b8] border border-[#0067b8]/25 bg-white hover:bg-sky-50 transition-colors"
                >
                  Windows 11 Pro + Office 2024 · {currentPrice(bundle.price)}
                </Link>
              )}
            </div>
          </div>

          {/* laptop showing the featured products */}
          <LaptopShowcase
            items={featured.map((p) => ({ name: p.name, slug: p.slug }))}
          />
        </div>
      </div>

      {/* shop by category */}
      <div className="max-w-7xl mx-auto px-4 pt-10 sm:pt-14">
        <div className="flex items-end justify-between mb-5">
          <h2 className="okh-wordmark text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#0b1f3a]">Shop by category</h2>
          <Link href="/products" className="inline-flex items-center gap-1 text-sm font-bold text-[#e3611f] hover:text-[#c0330f]">
            View all <LineIcon name="arrowRight" className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5">
          {CATEGORIES.map((c) => {
            const picks = c.picks.map((n) => getProductByName(n)).filter(Boolean) as NonNullable<ReturnType<typeof getProductByName>>[];
            const count = catalog[c.cat].length;
            return (
              <div key={c.cat} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                <div className="flex items-center gap-3">
                  <span className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${c.tint} ${c.accent}`}>
                    <CategoryGlyph cat={c.cat} className="h-5 w-5" />
                  </span>
                  <h3 className="font-extrabold text-[#0b1f3a] text-lg leading-tight">{c.title}</h3>
                </div>
                <ul className="mt-3 divide-y divide-slate-100">
                  {picks.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/products/${p.slug}`}
                        className="group flex items-center justify-between gap-3 py-2 text-[14px] sm:text-[15px]"
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg ${c.tint}`}>
                            <Image src={getProductBoxImage(p.name)} alt="" width={564} height={780} unoptimized loading="lazy" className="h-7 w-auto" />
                          </span>
                          <span className="min-w-0 line-clamp-2 leading-snug font-semibold text-slate-700 group-hover:text-[#0067b8]">{p.name}</span>
                        </span>
                        <span className="flex-shrink-0 font-extrabold tabular-nums text-[#0b1f3a]">{currentPrice(p.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/products#${c.cat}`}
                  className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-[#0067b8] hover:text-[#004e8c]"
                >
                  See all {count} <LineIcon name="arrowRight" className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* featured products */}
      <div className="max-w-7xl mx-auto px-4 pt-10 sm:pt-14">
        <div className="flex items-end justify-between mb-5">
          <h2 className="okh-wordmark text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#0b1f3a]">Featured products</h2>
          <Link href="/products" className="inline-flex items-center gap-1 text-sm font-bold text-[#e3611f] hover:text-[#c0330f]">
            View all <LineIcon name="arrowRight" className="h-4 w-4" />
          </Link>
        </div>
        <div className="-mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible">
          {featured.map((p) => (
            <div key={p.slug} className="w-[78%] flex-shrink-0 snap-start sm:w-auto flex flex-col rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-[0_16px_36px_-26px_rgba(11,31,58,0.5)]">
              <Link href={`/products/${p.slug}`} className="relative flex h-44 items-center justify-center rounded-xl bg-gradient-to-b from-[#f4f9ff] to-[#e6f1ff]" aria-label={p.name}>
                {p.category === "bundles" && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#e3611f] px-2.5 py-0.5 text-[11px] font-bold text-white">Bundle</span>
                )}
                <Image src={getProductBoxImage(p.name)} alt={`${p.name} box`} width={564} height={780} unoptimized className="h-36 w-auto drop-shadow-[0_14px_18px_rgba(2,40,80,0.25)]" />
              </Link>
              <h3 className="mt-4 font-bold leading-snug text-[#0b1f3a] min-h-[2.75rem]">
                <Link href={`/products/${p.slug}`} className="hover:text-[#0067b8]">{p.name}</Link>
              </h3>
              <p className="mt-1 text-xs text-slate-500 line-clamp-1">{p.features.slice(0, 2).join(" · ")}</p>
              <div className="mt-auto pt-3">
                <PriceTag price={p.price} className="text-2xl font-extrabold tabular-nums text-[#0b1f3a]" />
              </div>
              <AddToCartButton name={p.name} price={p.price} originalPrice={p.originalPrice} className="mt-3 w-full py-3" />
            </div>
          ))}
        </div>
      </div>

      {/* trust strip */}
      <div className="max-w-7xl mx-auto px-4 pt-8 pb-10 sm:pb-14">
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200">
          {TRUST.map((t) => (
            <li key={t.title} className="flex items-center gap-3 bg-[#f8fafc] px-3 py-3.5 sm:px-5 sm:py-4">
              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                <LineIcon name={t.icon} className="h-[18px] w-[18px]" />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] sm:text-sm font-bold text-[#0b1f3a] leading-tight">{t.title}</span>
                <span className="block text-[11px] sm:text-xs text-slate-500 leading-tight mt-0.5">{t.sub}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
