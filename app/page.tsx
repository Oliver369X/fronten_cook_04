import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { HowItWorks } from "@/components/how-it-works"
import { FeaturedModels } from "@/components/featured-models"
import { RecentCreations } from "@/components/recent-creations"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <HowItWorks />
        <FeaturedModels />
        <RecentCreations />
      </main>
      <Footer />
    </div>
  )
}
