"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ImageDetails } from "@/components/gallery/image-details"

interface ImagePageProps {
  params: {
    id: string
  }
}

export default function ImagePage({ params }: ImagePageProps) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-16">
        <ImageDetails imageId={params.id} />
      </main>

      <Footer />
    </div>
  )
}
