"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { GalleryHeader } from "@/components/gallery/gallery-header"
import { GalleryFilters } from "@/components/gallery/gallery-filters"
import { ImageGrid } from "@/components/gallery/image-grid"
import { GallerySearch } from "@/components/gallery/gallery-search"

export default function GalleryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedModel, setSelectedModel] = useState("all")
  const [selectedCreator, setSelectedCreator] = useState("all")
  const [sortBy, setSortBy] = useState("recent")
  const [viewMode, setViewMode] = useState<"masonry" | "grid">("masonry")

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-16">
        <GalleryHeader />

        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Search and View Controls */}
            <div className="mb-8">
              <GallerySearch
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Filters Sidebar */}
              <div className="lg:col-span-1">
                <GalleryFilters
                  selectedModel={selectedModel}
                  onModelChange={setSelectedModel}
                  selectedCreator={selectedCreator}
                  onCreatorChange={setSelectedCreator}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                />
              </div>

              {/* Images Grid */}
              <div className="lg:col-span-3">
                <ImageGrid
                  searchQuery={searchQuery}
                  selectedModel={selectedModel}
                  selectedCreator={selectedCreator}
                  sortBy={sortBy}
                  viewMode={viewMode}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
