import Image from "next/image";
import Link from "next/link";
import { catalog, type CatalogCategory } from "../lib/catalog";
import { getProductByName } from "../lib/blogAds";
import { getProductBoxImage } from "../lib/productImage";
import LineIcon from "./LineIcon";
import PriceTag, { currentPrice } from "./PriceTag";
import AddToCartButton from "./AddToCartButton";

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

const HERO_BOXES = ["Windows 11 Pro", "Office 2024 Professional Plus", "Windows Server 2025 Standard"];

const CATEGORIES: { cat: CatalogCategory; title: string; blurb: string; box: string; tint: string }[] = [
  { cat: "windows", title: "Windows", blurb: "Windows 11 & 10, Home and Pro", box: "Windows 11 Pro", tint: "from-[#eaf4ff] to-[#d6e9ff]" },
  { cat: "office", title: "Microsoft Office", blurb: "Office 2024, 2021 & 2019", box: "Office 2024 Professional Plus", tint: "from-[#fff1ea] to-[#ffe0d1]" },
  { cat: "server", title: "Windows Server", blurb: "Server 2025, 2022 & CALs", box: "Windows Server 2025 Standard", tint: "from-[#eef1ff] to-[#dfe5ff]" },
];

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

const num = (s: string) => parseFloat(s.replace(/[^0-9.]/g, "")) || 0;

// Lowest price in a category (in stock only), as the buyer would pay it now.
function fromPrice(cat: CatalogCategory): string | null {
  const prices = catalog[cat].filter((p) => !p.outOfStock).map((p) => p.price);
  if (!prices.length) return null;
  const min = prices.reduce((a, b) => (num(b) < num(a) ? b : a));
  return currentPrice(min);
}

export default function StorefrontHero() {
  const featured = FEATURED.map((n) => getProductByName(n)).filter(Boolean) as NonNullable<ReturnType<typeof getProductByName>>[];
  const bundle = featured.find((p) => p.category === "bundles");

  return (
    <section className="relative bg-white">
      {/* quick category links */}
      <nav aria-label="Shop by category" className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex gap-1 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {NAV.map((n) => (
              <li key={n.label} className="flex-shrink-0">
                <Link
                  href={n.href}
                  className="inline-flex items-center rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-sky-50 hover:text-[#0067b8] transition-colors"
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

          {/* product boxes */}
          <div className="relative mx-auto h-[210px] w-full max-w-[340px] sm:h-[280px] sm:max-w-[440px] lg:h-[340px] lg:max-w-[520px]" aria-hidden="true">
            <div className="absolute inset-x-[8%] bottom-[6%] top-[4%] rounded-full bg-[radial-gradient(circle,#cfe5ff_0%,#e6f1ff_55%,transparent_72%)]" />
            <div className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#e3611f]/35" />
            <div className="absolute inset-x-[14%] bottom-[4%] h-5 rounded-[50%] bg-[#0b1f3a]/15 blur-md" />
            {HERO_BOXES.map((n, i) => (
              <Image
                key={n}
                src={getProductBoxImage(n)}
                alt=""
                width={564}
                height={780}
                unoptimized
                priority={i === 1}
                className={`absolute bottom-[8%] w-auto drop-shadow-[0_18px_22px_rgba(2,40,80,0.28)] ${
                  i === 0
                    ? "left-[6%] h-[64%] -rotate-[7deg]"
                    : i === 1
                    ? "left-1/2 -translate-x-1/2 h-[82%] z-10"
                    : "right-[6%] h-[64%] rotate-[7deg]"
                }`}
              />
            ))}
          </div>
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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5">
          {CATEGORIES.map((c) => {
            const from = fromPrice(c.cat);
            return (
              <Link
                key={c.cat}
                href={`/products#${c.cat}`}
                className="group flex sm:flex-col items-center gap-4 sm:gap-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-5 sm:text-center hover:border-[#0067b8]/40 hover:shadow-[0_16px_34px_-22px_rgba(0,103,184,0.6)] transition-all"
              >
                <span className={`flex h-20 w-20 sm:h-32 sm:w-full flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-b ${c.tint}`}>
                  <Image src={getProductBoxImage(c.box)} alt="" width={564} height={780} unoptimized className="h-16 sm:h-28 w-auto drop-shadow-[0_10px_14px_rgba(2,40,80,0.25)] transition-transform duration-300 group-hover:scale-105" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold text-[#0b1f3a] text-lg">{c.title}</span>
                  <span className="block text-sm text-slate-500">{c.blurb}</span>
                  <span className="mt-1.5 inline-flex items-center gap-1 text-sm font-bold text-[#0067b8]">
                    {from ? <>From {from}</> : "Explore"} <LineIcon name="arrowRight" className="h-3.5 w-3.5" />
                  </span>
                </span>
              </Link>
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
