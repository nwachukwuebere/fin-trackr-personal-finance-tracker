"use client"
import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import TestimonialSection from "@/components/testimonial-section"
import PricingSection from "@/components/pricing-section"
import AboutSection from "@/components/about-section"
import Footer from "@/components/footer"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <TestimonialSection />
      <PricingSection />
      <Footer />
    </div>
  )
}
