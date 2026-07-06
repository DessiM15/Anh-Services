import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ServicesOverview from "@/components/ServicesOverview";
import TrustStats from "@/components/TrustStats";
import HowItWorks from "@/components/HowItWorks";
import ServiceDetail from "@/components/ServiceDetail";
import Testimonials from "@/components/Testimonials";
import AboutAnh from "@/components/AboutAnh";
import FAQ from "@/components/FAQ";
import BookConsultation from "@/components/BookConsultation";

export const metadata: Metadata = {
  title: "Your Financial Future, Secured | Doan Financial Services",
  description:
    "Comprehensive financial services for individuals and families. Insurance, retirement planning, wealth management, and tax strategy. Book a free consultation today.",
  openGraph: {
    title: "Your Financial Future, Secured | Doan Financial Services",
    description:
      "Protect what matters most. Comprehensive insurance, retirement planning, wealth management, and tax strategy — tailored to your life.",
    url: "/",
  },
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <TrustStats />
      <HowItWorks />
      <ServiceDetail />
      <Testimonials />
      <AboutAnh />
      <FAQ />
      <BookConsultation />
    </>
  );
}
