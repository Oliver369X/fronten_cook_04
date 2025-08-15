"use client"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PlaygroundInterface } from "@/components/playground/playground-interface"

export default function PlaygroundPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-16">
        {/* Header */}
        <section className="py-8 bg-card/30 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">AI Generation Playground</h1>
              <p className="text-lg text-muted-foreground">
                Create stunning images with AI models and real-time editing tools
              </p>
            </div>
          </div>
        </section>

        {/* Playground Interface */}
        <PlaygroundInterface />
      </main>

      <Footer />
    </div>
  )
}
