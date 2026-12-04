import Image from "next/image";
import Link from "next/link";
import { catalog, type CatalogCategory } from "../lib/catalog";
import { getProductByName } from "../lib/blogAds";
import { getProductBoxImage, getProductIcon } from "../lib/productImage";
import LineIcon from "./LineIcon";
import PriceTag, { currentPrice } from "./PriceTag";
import CardBuyButtons from "./CardBuyButtons";
import LaptopShowcase from "./LaptopShowcase";

// Homepage top: a clean, product-first storefront. Intro + quick category
// links, "Shop by category", and two shelves of products.
// Every price comes from the catalog (sale price while the sale runs), so it
// always matches the product page, cart and checkout.
// Colours: emerald = buy actions, Microsoft blue = links, Office orange = accent.

// Each category lights up in its own colour on hover.
const NAV: { label: string; href: string; hover: string }[] = [
  { label: "Windows", href: "/products#windows", hover: "hover:bg-[#e8f2fc] hover:text-[#0067b8] hover:after:bg-[#0067b8]" },
  { label: "Office", href: "/products#office", hover: "hover:bg-[#fdeee5] hover:text-[#d24f12] hover:after:bg-[#e3611f]" },
  { label: "Server", href: "/products#server", hover: "hover:bg-[#eaf1f9] hover:text-[#2f6fb0] hover:after:bg-[#2f6fb0]" },
  { label: "Visio", href: "/products#visio", hover: "hover:bg-[#e6f5f3] hover:text-[#0f766e] hover:after:bg-[#0f9488]" },
  { label: "Project", href: "/products#project", hover: "hover:bg-[#e8f6ec] hover:text-[#15803d] hover:after:bg-[#16a34a]" },
  { label: "SQL Server", href: "/products#sql", hover: "hover:bg-[#fbeceb] hover:text-[#b0332a] hover:after:bg-[#c0392b]" },
  { label: "Bundles", href: "/products#bundles", hover: "hover:bg-[#f1ebfe] hover:text-[#7c3aed] hover:after:bg-[#7c3aed]" },
  { label: "Support", href: "/faq", hover: "hover:bg-emerald-50 hover:text-emerald-700 hover:after:bg-emerald-600" },
];

// "Shop by category": no pictures, just each category's most popular picks with
// the price a buyer pays today, so people can jump straight to a product.
const CATEGORIES: { cat: CatalogCategory; title: string; blurb: string; tint: string; card: string; name: string; more: string; picks: string[] }[] = [
  { cat: "windows", title: "Windows", blurb: "Windows 11 & 10, Home and Pro", tint: "bg-[#eaf4ff]", card: "hover:border-[#0067b8]/50 hover:shadow-[0_18px_40px_-22px_rgba(0,103,184,0.55)]", name: "group-hover:text-[#0067b8]", more: "text-[#0067b8] hover:bg-[#e8f2fc]", picks: ["Windows 11 Pro", "Windows 11 Home", "Windows 10 Pro"] },
  { cat: "office", title: "Microsoft Office", blurb: "Office 2024, 2021 & 2019", tint: "bg-[#fff1ea]", card: "hover:border-[#e3611f]/50 hover:shadow-[0_18px_40px_-22px_rgba(227,97,31,0.55)]", name: "group-hover:text-[#d24f12]", more: "text-[#d24f12] hover:bg-[#fdeee5]", picks: ["Office 2024 Professional Plus", "Office Home 2024", "Office 2021 Professional Plus"] },
  { cat: "server", title: "Windows Server", blurb: "Server 2025, 2022 & 2019", tint: "bg-[#eaf1f9]", card: "hover:border-[#2f6fb0]/50 hover:shadow-[0_18px_40px_-22px_rgba(47,111,176,0.55)]", name: "group-hover:text-[#2f6fb0]", more: "text-[#2f6fb0] hover:bg-[#eaf1f9]", picks: ["Windows Server 2025 Standard", "Windows Server 2022 Standard", "Windows Server 2019 Standard"] },
];

const FEATURED = [
  "Windows 11 Pro",
  "Office 2024 Professional Plus",
  "Windows 11 Pro + Office 2024 Pro Plus Bundle",
];

// Second shelf of products, shown under the featured ones.
const MORE = ["Windows 11 Home", "Office Home 2024", "Windows Server 2025 Standard"];

type Product = NonNullable<ReturnType<typeof getProductByName>>;
const pick = (names: string[]) => names.map((n) => getProductByName(n)).filter((p): p is Product => !!p && !p.outOfStock);

// One large product card: big box image, name, price, add to cart.
function ProductCard({ p }: { p: Product }) {
  return (
    <div className="w-[84%] flex-shrink-0 snap-start sm:w-auto flex flex-col rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-[0_16px_36px_-26px_rgba(11,31,58,0.5)]">
      <Link href={`/products/${p.slug}`} className="group relative flex h-64 sm:h-72 items-center justify-center rounded-xl bg-gradient-to-b from-[#f4f9ff] to-[#e1eefe]" aria-label={p.name}>
        {p.category === "bundles" && (
          <span className="absolute left-3 top-3 rounded-full bg-[#e3611f] px-2.5 py-0.5 text-[11px] font-bold text-white">Bundle</span>
        )}
        <Image src={getProductBoxImage(p.name)} alt={`${p.name} box`} width={564} height={780} unoptimized className="h-56 sm:h-64 w-auto drop-shadow-[0_18px_22px_rgba(2,40,80,0.28)] transition-transform duration-300 group-hover:-translate-y-1" />
      </Link>
      <h3 className="mt-4 text-lg font-bold leading-snug text-[#0b1f3a] min-h-[3.1rem]">
        <Link href={`/products/${p.slug}`} className="hover:text-[#0067b8]">{p.name}</Link>
      </h3>
      <p className="mt-1 text-sm text-slate-500 line-clamp-1">{p.features.slice(0, 2).join(" · ")}</p>
      <div className="mt-auto pt-3">
        <PriceTag price={p.price} className="text-3xl font-extrabold tabular-nums text-[#0b1f3a]" />
      </div>
      <CardBuyButtons name={p.name} price={p.price} originalPrice={p.originalPrice} />
    </div>
  );
}

function Shelf({ title, products }: { title: string; products: Product[] }) {
  return (
    <div className="max-w-7xl mx-auto px-4 pt-10 sm:pt-14">
      <div className="flex items-end justify-between mb-5">
        <h2 className="okh-wordmark text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#0b1f3a]">{title}</h2>
        <Link href="/products" className="inline-flex items-center gap-1 text-sm font-bold text-[#e3611f] hover:text-[#c0330f]">
          View all <LineIcon name="arrowRight" className="h-4 w-4" />
        </Link>
      </div>
      <div className="-mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible">
        {products.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>
    </div>
  );
}

export default function StorefrontHero() {
  const featured = FEATURED.map((n) => getProductByName(n)).filter(Boolean) as NonNullable<ReturnType<typeof getProductByName>>[];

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
                  className={`relative inline-flex items-center rounded-lg px-2.5 sm:px-3 py-1.5 text-sm font-semibold text-slate-700 transition-colors after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-[2px] after:rounded-full after:bg-transparent after:transition-colors ${n.hover}`}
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
            <p className="hidden sm:block text-[#e3611f] text-sm font-bold uppercase tracking-[0.14em]">Windows · Office · Server licenses</p>
            <h1 className="okh-wordmark sm:mt-3 text-[2.15rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.03em] text-[#0b1f3a]">
              Power your PC with the right Microsoft software
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0">
              Lifetime license keys for one PC, emailed after payment. Activate on Microsoft&apos;s servers, with a 30-day money-back guarantee.
            </p>
            {/* computers: button under the text */}
            <div className="mt-7 hidden lg:flex gap-3 justify-start">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-extrabold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 shadow-[0_14px_28px_-14px_rgba(5,150,105,0.85)] transition-colors"
              >
                Browse products <LineIcon name="arrowRight" className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* laptop showing the featured products */}
          <LaptopShowcase
            items={featured.map((p) => ({ name: p.name, slug: p.slug }))}
          />

          {/* phones and tablets: button under the laptop */}
          <div className="-mt-2 flex flex-col sm:flex-row justify-center lg:hidden">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-extrabold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 shadow-[0_14px_28px_-14px_rgba(5,150,105,0.85)] transition-colors"
              >
                Browse products <LineIcon name="arrowRight" className="h-4 w-4" />
              </Link>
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5">
          {CATEGORIES.map((c) => {
            const picks = c.picks.map((n) => getProductByName(n)).filter(Boolean) as NonNullable<ReturnType<typeof getProductByName>>[];
            const count = catalog[c.cat].length;
            return (
              <div key={c.cat} className={`flex flex-col rounded-2xl border border-slate-200 bg-white p-4 pt-6 sm:p-5 sm:pt-7 shadow-[0_16px_36px_-28px_rgba(11,31,58,0.5)] transition-[border-color,box-shadow] duration-200 ${c.card}`}>
                <div className="flex flex-col items-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-[20px] bg-white ring-1 ring-slate-200 shadow-[0_10px_22px_-12px_rgba(11,31,58,0.45),inset_0_-3px_0_rgba(15,23,42,0.06)]">
                    <Image src={getProductIcon(c.picks[0])} alt="" width={260} height={260} unoptimized loading="lazy" className="h-10 w-10" />
                  </span>
                  <h3 className="mt-4 font-extrabold text-[#0b1f3a] text-lg leading-tight">{c.title}</h3>
                  <p className="mt-0.5 text-sm text-slate-500">{c.blurb}</p>
                </div>
                <ul className="mt-4 mb-auto divide-y divide-slate-100 border-t border-slate-100">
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
                          <span className={`min-w-0 line-clamp-2 leading-snug font-semibold text-slate-700 transition-colors ${c.name}`}>{p.name}</span>
                        </span>
                        <span className="flex-shrink-0 font-extrabold tabular-nums text-[#0b1f3a]">{currentPrice(p.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/products#${c.cat}`}
                  className={`mt-3 flex items-center justify-center gap-1 rounded-xl bg-slate-50 py-2 text-sm font-bold transition-colors ${c.more}`}
                >
                  See all {count} <LineIcon name="arrowRight" className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      <Shelf title="Featured products" products={featured} />
      <Shelf title="More top sellers" products={pick(MORE)} />
      <div className="pb-10 sm:pb-14" />
    </section>
  );
}
