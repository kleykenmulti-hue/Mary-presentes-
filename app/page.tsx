import { AnnouncementBar } from "@/components/announcement-bar"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProductCatalog } from "@/components/product-catalog"
import { ConsultancySection } from "@/components/consultancy-section"
import { BenefitsSection } from "@/components/benefits-section"
import { KitsSection } from "@/components/kits-section"
import { TestimonialSection } from "@/components/testimonial-section"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <HeroSection />
      <ProductCatalog />
      <ConsultancySection />
      <BenefitsSection />
      <KitsSection />
      <TestimonialSection />
      <FAQSection />
      <Footer />
    </main>
  )
}
