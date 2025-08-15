"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ModelDetails } from "@/components/marketplace/model-details"

interface ModelPageProps {
  params: {
    id: string
  }
}

export default function ModelPage({ params }: ModelPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-16">
        <ModelDetails modelId={params.id} />
      </main>

      <Footer />
    </div>
  )
}
