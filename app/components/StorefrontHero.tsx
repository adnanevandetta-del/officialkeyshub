import Image from "next/image";
import Link from "next/link";
import { catalog, type CatalogCategory } from "../lib/catalog";
import { getProductByName } from "../lib/blogAds";
import { getProductBoxImage } from "../lib/productImage";
import LineIcon from "./LineIcon";
import PriceTag, { currentPrice } from "./PriceTag";
import AddToCartButton from "./AddToCartButton";
import LaptopShowcase from "./LaptopShowcase";
import Badge3D, { type BadgeTone } from "./Badge3D";

// Homepage top: a clean, product-first storefront. Intro + quick category
// links, "Shop by category", and two shelves of products.
// Every price comes from the catalog (sale price while the sale runs), so it
// always matches the product page, cart and checkout.
// Colours: emerald = buy actions, Microsoft blue = links, Office orange = accent.

// Each category lights up in its own colour on hover.
const NAV: { label: string; href: string; hover: string }[] = [
  { label: "Windows", href: "/products#windows", hover: "hover:bg-[#e8f2fc] hover:text-[#0067b8] hover:after:bg-[#0067b8]" },
  { label: "Office", href: "/products#office", hover: "hover:bg-[#fdeee5] hover:text-[#d24f12] hover:after:bg-[#e3611f]" },
  { label: "Server", href: "/products#server", hover: "hover:bg-[#eeedfd] hover:text-[#4f46e5] hover:after:bg-[#4f46e5]" },
  { label: "Visio", href: "/products#visio", hover: "hover:bg-[#e9eefa] hover:text-[#3955a3] hover:after:bg-[#3955a3]" },
  { label: "Project", href: "/products#project", hover: "hover:bg-[#e7f3e8] hover:text-[#31752f] hover:after:bg-[#31752f]" },
  { label: "SQL Server", href: "/products#sql", hover: "hover:bg-[#fbeaea] hover:text-[#b91c1c] hover:after:bg-[#b91c1c]" },
  { label: "Bundles", href: "/products#bundles", hover: "hover:bg-[#f1ebfe] hover:text-[#7c3aed] hover:after:bg-[#7c3aed]" },
  { label: "Support", href: "/faq", hover: "hover:bg-emerald-50 hover:text-emerald-700 hover:after:bg-emerald-600" },
];

// "Shop by category": no pictures, just each category's most popular picks with
// the price a buyer pays today, so people can jump straight to a product.
const CATEGORIES: { cat: CatalogCategory; title: string; blurb: string; tone: BadgeTone; tint: string; picks: string[] }[] = [
  { cat: "windows", title: "Windows", blurb: "Windows 11 & 10, Home and Pro", tone: "blue", tint: "bg-[#eaf4ff]", picks: ["Windows 11 Pro", "Windows 11 Home", "Windows 10 Pro"] },
  { cat: "office", title: "Microsoft Office", blurb: "Office 2024, 2021 & 2019", tone: "orange", tint: "bg-[#fff1ea]", picks: ["Office 2024 Professional Plus", "Office Home 2024", "Office 2021 Professional Plus"] },
  { cat: "server", title: "Windows Server", blurb: "Server 2025, 2022 & 2019", tone: "indigo", tint: "bg-[#eef1ff]", picks: ["Windows Server 2025 Standard", "Windows Server 2022 Standard", "Windows Server 2019 Standard"] },
];

// Simple line glyphs for the category headers (drawn here, not brand logos).
function CategoryGlyph({ cat, className = "" }: { cat: CatalogCategory; className?: string }) {
  const common = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className, "aria-hidden": true };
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
      <AddToCartButton name={p.name} price={p.price} originalPrice={p.originalPrice} className="mt-3 w-full py-3.5 text-base" />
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
            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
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
              <div key={c.cat} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 pt-6 sm:p-5 sm:pt-7 shadow-[0_16px_36px_-28px_rgba(11,31,58,0.5)]">
                <div className="flex flex-col items-center text-center">
                  <Badge3D tone={c.tone} className="h-16 w-16 rounded-[20px]">
                    <CategoryGlyph cat={c.cat} className="h-8 w-8" />
                  </Badge3D>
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
                          <span className="min-w-0 line-clamp-2 leading-snug font-semibold text-slate-700 group-hover:text-[#0067b8]">{p.name}</span>
                        </span>
                        <span className="flex-shrink-0 font-extrabold tabular-nums text-[#0b1f3a]">{currentPrice(p.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/products#${c.cat}`}
                  className="mt-3 flex items-center justify-center gap-1 rounded-xl bg-slate-50 py-2 text-sm font-bold text-[#0067b8] hover:bg-sky-50 hover:text-[#004e8c]"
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
