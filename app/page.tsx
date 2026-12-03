import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import PromoBanner from "./components/PromoBanner";
import FeatureBar from "./components/FeatureBar";
import Hero3D from "./components/Hero3D";
import StorefrontHero from "./components/StorefrontHero";
import ActivationGuideSection from "./components/ActivationGuideSection";
import Footer from "./components/Footer";
import LatestGuides from "./components/LatestGuides";
import BlackFridayBundles from "./components/BlackFridayBundles";

// Canonical for the homepage only — set per page (not in the root layout) so it is
// not inherited by every other page.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <PromoBanner />
      <Navbar />
      <main>
      <FeatureBar />
      {/* Product-first storefront: intro, categories, featured products, trust.
          The full catalog lives on /products ("Browse products" / "View all"). */}
      <StorefrontHero />
      {/* Sale bundles (renders nothing when the sale is off). */}
      <BlackFridayBundles />
      {/* The 3D bundle billboard. */}
      <Hero3D />
      <ActivationGuideSection />
      <LatestGuides />
      </main>
      <Footer />
    </>
  );
}
