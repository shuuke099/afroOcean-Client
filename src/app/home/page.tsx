import React from "react";

import CategoriesSidebar from "@/components/home/CategoriesSidebar";
import HotProductVideos from "@/components/home/HotProductVideos";
import AnalystsChoice from "@/components/home/AnalystsChoice";
import NewProducts from "@/components/home/ProductCard";
import ReadyToOrder from "@/components/home/ReadyToOrder";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import TopBrands from "@/components/home/TopBrands";
import Newsletter from "@/components/home/Newsletter";
import FooterLinks from "@/components/home/FooterLinks";
import Header from "@/components/layout/Header";
import HeroBanner from "@/components/home/HeroBanner";
import AdCardGroup from "@/components/home/AdCardGroup";
import ProductList from "@/components/home/ProductList";
import Container from "@/components/ui/container";

export const metadata = {
  title: "MultiVendor Marketplace | Fast Deals, Trusted Sellers",
  description:
    "Shop and sell in Somalia, Kenya, Minnesota, and beyond. Discover trending products, verified sellers, and unbeatable deals.",
  keywords: [
    "multi-vendor marketplace",
    "Somali ecommerce",
    "East Africa online shopping",
    "Jumia alternative",
    "buy and sell online",
  ],
  openGraph: {
    title: "MultiVendor Marketplace",
    description:
      "Join the largest Somali-focused marketplace. Trusted sellers. Fast delivery.",
    // url: "https://yourdomain.com",
    siteName: "MultiVendor",
    images: [
      {
        // url: "https://yourdomain.com/og-home.jpg", // update with your hero banner
        width: 1200,
        height: 630,
        alt: "MultiVendor homepage banner",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MultiVendor Marketplace",
    description: "Trusted sellers. Smart shopping. Join now.",
    // images: ["https://yourdomain.com/og-home.jpg"],
  },
};
export default function HomePage() {
  return (
    <>
      <Header />
      <Container>
        <section className="mt-6">
          <h2 className="text-lg font-bold mb-2">🔥 Hot Products</h2>
          <ProductList />
        </section>
        {/* Main Sections */}
        {/* <div className="max-w-7xl mx-auto px-4 space-y-12 mt-10">
        <HotProductVideos />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnalystsChoice />
          <NewProducts />
        </div>

        <ReadyToOrder />
        <FeaturedCategories />
        <TopBrands />
        <Newsletter />
      </div> */}
      </Container>
      <FooterLinks />
    </>
  );
}
