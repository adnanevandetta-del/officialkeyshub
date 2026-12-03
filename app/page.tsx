import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import PromoBanner from "./components/PromoBanner";
import FeatureBar from "./components/FeatureBar";
import Hero3D from "./components/Hero3D";
import StorefrontHero from "./components/StorefrontHero";
import Products from "./components/Products";
import MovingProductShowcase from "./components/MovingProductShowcase";
import TrustBadges from "./components/TrustBadges";
import CustomerReviews from "./components/CustomerReviews";
import ActivationGuideSection from "./components/ActivationGuideSection";
import PopularProducts from "./components/PopularProducts";
import Office2024Promo from "./components/Office2024Promo";
import PartnerProgramPromo from "./components/PartnerProgramPromo";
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
      {/* Product-first storefront: intro, categories, featured products, trust. */}
      <StorefrontHero />
      <Products />
      <BlackFridayBundles />
      <MovingProductShowcase />
      {/* The 3D bundle billboard, now further down the page. */}
      <Hero3D />
      <TrustBadges />
      <CustomerReviews />
      <ActivationGuideSection />
      <Office2024Promo />
      <PopularProducts />
      <PartnerProgramPromo />
      <LatestGuides />
      </main>
      <Footer />
    </>
  );
}
