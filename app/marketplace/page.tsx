"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MarketplaceHeader } from "@/components/marketplace/marketplace-header"
import { MarketplaceFilters } from "@/components/marketplace/marketplace-filters"
import { ModelGrid } from "@/components/marketplace/model-grid"
import { SearchBar } from "@/components/marketplace/search-bar"

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("popularity")
  const [priceRange, setPriceRange] = useState([0, 1])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-16">
        <MarketplaceHeader />

        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Search and Filters */}
            <div className="mb-8">
              <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Filters Sidebar */}
              <div className="lg:col-span-1">
                <MarketplaceFilters
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  priceRange={priceRange}
                  onPriceRangeChange={setPriceRange}
                />
              </div>

              {/* Models Grid */}
              <div className="lg:col-span-3">
                <ModelGrid
                  searchQuery={searchQuery}
                  selectedCategory={selectedCategory}
                  sortBy={sortBy}
                  priceRange={priceRange}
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
