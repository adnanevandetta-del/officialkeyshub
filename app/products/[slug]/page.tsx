import { bfPrice, blackFridayActive } from "../../lib/promo";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import FeatureBar from "../../components/FeatureBar";
import Footer from "../../components/Footer";
import ProductBuySection from "../../components/ProductBuySection";
import ProductImageZoom from "../../components/ProductImageZoom";
import MobileBuyBar from "../../components/MobileBuyBar";
import { getProductImage } from "../../lib/productImage";
import { guidesFor } from "../../lib/relatedGuides";
import {
  allProducts,
  getProductBySlug,
  canonicalSlugFor,
  categoryLabel,
  type CatalogCategory,
  type FlatProduct,
} from "../../lib/catalog";

const SITE = "https://www.officialkeyshub.com";

// Who makes the product — Microsoft for everything except the antivirus range.
// Used so copy, structured data and FAQs never call a Kaspersky or Norton key
// a "Microsoft license".
const ANTIVIRUS_BRANDS = ["Trend Micro", "Kaspersky", "Norton", "Bitdefender", "McAfee", "ESET", "Avast"];
function vendorOf(p: FlatProduct): string {
  if (p.category !== "antivirus") return "Microsoft";
  return ANTIVIRUS_BRANDS.find((b) => p.name.startsWith(b)) ?? p.name.split(" ")[0];
}

// Page title kept under ~60 characters so Google shows it in full.
function pageTitle(p: FlatProduct): string {
  const full = `${p.name} — Genuine Key, Delivered in Minutes`;
  return full.length <= 60 ? full : `${p.name} — Genuine Key`;
}

function numericPrice(p: string): string {
  return parseFloat(p.replace(/[^0-9.]/g, "")).toFixed(2);
}

// Category-specific overview copy so each page reads distinctly by product
// family (not one boilerplate paragraph repeated across the whole catalog).
const categoryIntro: Record<CatalogCategory, string> = {
  bundles:
    "This bundle pairs a full Windows license with the Office suite, so you can set up a new PC end to end for one low price instead of buying each license separately.",
  windows:
    "Windows licenses from Official Keys Hub give you the full desktop operating system with security updates and feature upgrades, activated permanently against your hardware or Microsoft account.",
  office:
    "This Office license unlocks the full desktop apps — Word, Excel, PowerPoint and more — installed locally with no ongoing subscription, so you own the version you buy for good.",
  server:
    "Windows Server licensing is built for businesses running on-premises workloads, virtual machines and network roles. This license activates genuinely and is covered by our replacement guarantee.",
  visio:
    "Visio and Project are Microsoft's professional diagramming and planning tools. This license installs the full desktop application for building flowcharts, org charts and project schedules.",
  project:
    "Microsoft Project is the industry standard for planning schedules, tracking tasks and managing resources. This license installs the complete desktop application, activated for good.",
  sql:
    "SQL Server powers databases and business applications at scale. This genuine license activates with Microsoft and is ideal for developers and businesses running production or test workloads.",
  visualstudio:
    "Visual Studio is Microsoft's flagship IDE for building apps across web, desktop, cloud and mobile. This license unlocks the full professional development environment.",
  antivirus:
    "This security license keeps your devices protected with real-time malware, ransomware and phishing defense, backed by regular definition updates for the full term of the license.",
};

// Product-specific "at a glance" facts, derived only from catalog data.
function savingsPct(p: FlatProduct): number | null {
  const now = parseFloat(p.price.replace(/[^0-9.]/g, ""));
  const was = parseFloat((p.originalPrice || "").replace(/[^0-9.]/g, ""));
  if (!now || !was || was <= now) return null;
  return Math.round(((was - now) / was) * 100);
}

function specsFor(p: FlatProduct): { label: string; value: string }[] {
  const feats = p.features.join(" ").toLowerCase();
  const licenseType = /lifetime/.test(feats)
    ? "Lifetime (one-time purchase)"
    : /subscription|1 year|12 month|annual/.test(feats)
      ? "Subscription"
      : "Genuine license";
  const activation = /phone activation|offline/.test(feats)
    ? "Phone / offline activation"
    : /online activation|digital/.test(feats)
      ? "Online (Microsoft servers)"
      : "Standard product key";
  const deviceFeat = p.features.find((f) => /\bpc\b|device|user/i.test(f));
  const specs: { label: string; value: string }[] = [
    { label: "Product", value: p.name },
    { label: "Category", value: categoryLabel[p.category] },
    { label: "License type", value: licenseType },
    { label: "Activation", value: activation },
    { label: "Coverage", value: deviceFeat ?? "1 device" },
    { label: "Delivery", value: "Delivered by email in minutes" },
    { label: "Price", value: p.price },
  ];
  const pct = savingsPct(p);
  if (pct) specs.push({ label: "Retail price", value: `${p.originalPrice} (${vendorOf(p)} list price)` });
  return specs;
}

function keywordsFor(p: FlatProduct): string {
  const n = p.name;
  const cat = categoryLabel[p.category];
  return [
    n,
    `buy ${n}`,
    `${n} key`,
    `${n} product key`,
    `${n} license`,
    `cheap ${n}`,
    `genuine ${n}`,
    `${n} activation key`,
    `${cat} key`,
    `${cat} license`,
    "genuine microsoft key",
    "fast delivery software key",
    "cheap microsoft license",
  ].join(", ");
}

function metaDescription(p: FlatProduct): string {
  // Kept under ~160 characters so the whole snippet shows in search results.
  const long = `Buy ${p.name} for ${p.price} — a genuine ${vendorOf(p)} license. Delivered by email in minutes, easy activation and a 30-day money-back guarantee.`;
  if (long.length <= 160) return long;
  return `Buy ${p.name} for ${p.price} — genuine ${vendorOf(p)} license, email delivery in minutes and a 30-day money-back guarantee.`;
}

function faqsFor(p: FlatProduct) {
  return [
    {
      q: `Is this ${p.name} key genuine?`,
      a: `Yes. Every ${p.name} key we sell is a genuine ${vendorOf(p)} license that activates on ${vendorOf(p)}'s own servers and receives official updates. We never sell cracked or pirated software.`,
    },
    {
      q: `How is my ${p.name} key delivered?`,
      a: `By email, within minutes. After payment your product key is emailed to you — usually within a few minutes — along with clear step-by-step activation instructions.`,
    },
    {
      q: `How do I activate ${p.name}?`,
      a: `Enter the key in the product's activation settings and it validates directly with ${vendorOf(p)}. Our Activation Guide walks you through it, and 24/7 support is available if you get stuck.`,
    },
    {
      q: `Is it legal to buy ${p.name} at this price?`,
      a: `Yes. We are an independent reseller of genuine licenses that activate directly on Microsoft's servers. The low price comes from legitimate sourcing, not from anything counterfeit, and every order has a 30-day money-back guarantee.`,
    },
    {
      q: `What if the ${p.name} key doesn't work?`,
      a: `If a key ever fails to activate, our support team provides a free replacement — or a full refund within 30 days. You're always protected.`,
    },
  ];
}

export function generateStaticParams() {
  return allProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) return { title: "Product Not Found | Official Keys Hub" };
  // Variants ("- Online/Phone/Bind Key") canonicalize to their base product.
  const canonicalUrl = `${SITE}/products/${canonicalSlugFor(p)}`;
  const url = canonicalUrl;
  const desc = metaDescription(p);
  return {
    title: pageTitle(p),
    description: desc,
    keywords: keywordsFor(p),
    alternates: { canonical: url },
    openGraph: {
      title: `${p.name} — Genuine ${vendorOf(p)} Key | Official Keys Hub`,
      description: `${p.name} for ${p.price}. Delivered in minutes, genuine license, 30-day money-back guarantee.`,
      url,
      type: "website",
      images: [{ url: `${SITE}/og/${p.slug}.jpg`, width: 1200, height: 630, alt: `${p.name} — Official Keys Hub` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${p.name} — Genuine ${vendorOf(p)} Key | Official Keys Hub`,
      description: `${p.name} for ${p.price}. Delivered in minutes, genuine license, 30-day money-back guarantee.`,
      images: [`${SITE}/og/${p.slug}.jpg`],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) notFound();

  const url = `${SITE}/products/${p.slug}`;
  const img = `${SITE}/og/${p.slug}.jpg`;
  const cat = categoryLabel[p.category];
  const faqs = faqsFor(p);
  const guides = guidesFor(p);
  const related = allProducts
    .filter((x) => x.category === p.category && x.slug !== p.slug)
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: p.name,
        description: metaDescription(p),
        image: img,
        sku: p.slug,
        brand: { "@type": "Brand", name: vendorOf(p) },
        category: cat,
        offers: {
          "@type": "Offer",
          url,
          // Same price the buy button charges (sale price while the Black Friday sale runs).
          price: numericPrice(blackFridayActive() ? bfPrice(p.price) : p.price),
          priceCurrency: "USD",
          availability: p.outOfStock ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
          // Date the current catalog prices took effect (last price change).
          validFrom: "2026-10-28",
          priceValidUntil: "2027-12-31",
          itemCondition: "https://schema.org/NewCondition",
          seller: { "@type": "Organization", name: "Official Keys Hub" },
          // Digital delivery by email: free, same day, to the US. Google uses
          // these two blocks to show price, shipping and returns in results.
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingRate: { "@type": "MonetaryAmount", value: "0", currency: "USD" },
            shippingDestination: { "@type": "DefinedRegion", addressCountry: "US" },
            deliveryTime: {
              "@type": "ShippingDeliveryTime",
              handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
              transitTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
            },
          },
          hasMerchantReturnPolicy: {
            "@type": "MerchantReturnPolicy",
            applicableCountry: "US",
            returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
            merchantReturnDays: 30,
            returnMethod: "https://schema.org/ReturnByMail",
            returnFees: "https://schema.org/FreeReturn",
            refundType: "https://schema.org/FullRefund",
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: cat, item: `${SITE}/products` },
          { "@type": "ListItem", position: 3, name: p.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <FeatureBar />
      <main className="min-h-screen pt-6 md:pt-10 pb-28 lg:pb-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          {/* Breadcrumb */}
          <nav className="text-sm text-gray-500 mb-6 flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <span className="text-gray-300">/</span>
            <Link href="/products" className="hover:text-blue-600">{cat}</Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-800 font-semibold">{p.name}</span>
          </nav>

          {/* Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
            {/* Image */}
            <ProductImageZoom
              src={getProductImage(p.name)}
              alt={`${p.name} genuine product key`}
              badge={p.badge}
            />

            {/* Buy panel */}
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full mb-3">
                <i className="fas fa-microchip text-blue-600 text-xs"></i>
                <span className="text-blue-700 text-xs font-bold uppercase tracking-wide">{cat}</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">{p.name}</h1>
              <p className="text-gray-600 mb-5">{p.description}</p>
              <ProductBuySection name={p.name} price={p.price} originalPrice={p.originalPrice} />
              {!p.outOfStock && <MobileBuyBar name={p.name} price={p.price} />}
            </div>
          </div>

          {/* Overview + features */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-14">
            <div className="lg:col-span-2 prose max-w-none">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About {p.name}</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Looking to <strong>buy {p.name}</strong> without paying full retail? Official Keys Hub delivers a
                genuine {p.name} product key for <strong>{p.price}</strong>{p.originalPrice ? <> ({vendorOf(p)}&apos;s retail price is {p.originalPrice})</> : null} — a genuine{" "}
                {vendorOf(p)} license that activates directly on {vendorOf(p)}&rsquo;s own servers. {p.description}, and it&rsquo;s
                delivered to your inbox within minutes of purchase.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">{p.overview ?? categoryIntro[p.category]}</p>

              <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">{p.name} at a glance</h3>
              <div className="overflow-hidden rounded-xl border border-gray-200 mb-2">
                <table className="w-full text-sm">
                  <tbody>
                    {specsFor(p).map((s, i) => (
                      <tr key={s.label} className={i % 2 ? "bg-gray-50" : "bg-white"}>
                        <th scope="row" className="text-left font-semibold text-gray-500 px-4 py-2.5 w-2/5 align-top">
                          {s.label}
                        </th>
                        <td className="text-gray-800 px-4 py-2.5">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                As an independent reseller, we source every {cat.toLowerCase()} license
                through legitimate channels — so you get the real thing at a fair price, backed by our 30-day money-back
                guarantee and 24/7 support. Not sure how activation works? Our{" "}
                <Link href="/activation-guide" className="text-blue-600 hover:underline">Activation Guide</Link>{" "}
                walks you through every step, and you can read more about how we keep keys genuine on our{" "}
                <Link href="/licensing" className="text-blue-600 hover:underline">Licensing &amp; Authenticity</Link>{" "}page.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">What you get</h3>
              <ul className="space-y-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-gray-700">
                    <i className="fas fa-check text-emerald-500 mt-1"></i>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">How to activate {p.name}</h3>
              <ol className="space-y-2 text-gray-700 list-decimal pl-6">
                <li>Complete your purchase and receive the key by email (usually within minutes).</li>
                <li>Open the product&rsquo;s activation settings and enter your key.</li>
                <li>The key validates directly with {vendorOf(p)} and activates your license.</li>
                <li>Need help? Message our 24/7 support by email for step-by-step assistance.</li>
              </ol>
            </div>

            {/* Trust sidebar */}
            <aside className="space-y-4">
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                <h3 className="text-gray-900 font-bold mb-4">Why buy from us</h3>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-2"><i className="fas fa-certificate text-blue-600 mt-0.5"></i> Genuine license, activates with {vendorOf(p)}</li>
                  <li className="flex items-start gap-2"><i className="fas fa-bolt text-blue-600 mt-0.5"></i> Delivered by email in minutes</li>
                  <li className="flex items-start gap-2"><i className="fas fa-scale-balanced text-blue-600 mt-0.5"></i> Activates on Microsoft&apos;s servers</li>
                  <li className="flex items-start gap-2"><i className="fas fa-rotate-left text-blue-600 mt-0.5"></i> 30-day money-back guarantee</li>
                  <li className="flex items-start gap-2"><i className="fas fa-headset text-blue-600 mt-0.5"></i> 24/7 email support</li>
                </ul>
              </div>
            </aside>
          </div>

          {/* FAQ */}
          <div className="mb-14">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently asked questions</h2>
            <div className="space-y-4 max-w-3xl">
              {faqs.map((f) => (
                <div key={f.q} className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                  <h3 className="text-gray-900 font-semibold mb-2">{f.q}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Guides: links every product page to its blog guides */}
          {guides.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Helpful guides</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {guides.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/blog/${g.slug}`}
                    className="group bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wide text-sky-700 mb-2">{g.category}</p>
                    <p className="text-gray-900 font-semibold leading-snug group-hover:text-sky-700">{g.title}</p>
                    <p className="text-gray-500 text-sm mt-2 line-clamp-2">{g.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Related */}
          {related.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Related {cat} keys</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/products/${r.slug}`}
                    className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                  >
                    <div className="relative h-24 mb-3 rounded-lg border border-gray-100 overflow-hidden flex items-center justify-center bg-gray-50">
                      <Image src={getProductImage(r.name)} alt={r.name} fill unoptimized className="object-contain p-2" />
                    </div>
                    <p className="text-gray-900 text-sm font-semibold line-clamp-2 mb-1">{r.name}</p>
                    <p className="text-blue-600 font-bold">{r.price}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
