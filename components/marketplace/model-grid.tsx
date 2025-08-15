"use client"

import { useState, useMemo } from "react"
import { ModelCard } from "./model-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Grid, List } from "lucide-react"

interface ModelGridProps {
  searchQuery: string
  selectedCategory: string
  sortBy: string
  priceRange: number[]
}

export function ModelGrid({ searchQuery, selectedCategory, sortBy, priceRange }: ModelGridProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [itemsPerPage, setItemsPerPage] = useState(12)
  const [currentPage, setCurrentPage] = useState(1)

  // Mock data - in real app this would come from API
  const allModels = [
    {
      id: "1",
      name: "Cyberpunk Portrait AI",
      creator: "DigitalArtist",
      image: "/cyberpunk-portrait.png",
      price: 0.05,
      rating: 4.9,
      uses: 1247,
      category: "portrait",
      tags: ["cyberpunk", "portrait", "neon"],
      description: "Create stunning cyberpunk-style portraits with neon lighting and futuristic aesthetics",
      createdAt: "2024-01-15",
      trending: true,
    },
    {
      id: "2",
      name: "Anime Style Generator",
      creator: "AnimeCreator",
      image: "/diverse-anime-characters.png",
      price: 0.03,
      rating: 4.8,
      uses: 892,
      category: "anime",
      tags: ["anime", "manga", "character"],
      description: "Generate beautiful anime-style characters and scenes",
      createdAt: "2024-01-12",
      trending: false,
    },
    {
      id: "3",
      name: "Abstract Art Engine",
      creator: "AbstractMaster",
      image: "/abstract-geometric-art.png",
      price: 0.07,
      rating: 4.7,
      uses: 634,
      category: "abstract",
      tags: ["abstract", "geometric", "colorful"],
      description: "Create mesmerizing abstract art with geometric patterns and vibrant colors",
      createdAt: "2024-01-10",
      trending: true,
    },
    {
      id: "4",
      name: "Landscape Painter AI",
      creator: "NatureLover",
      image: "/majestic-mountain-vista.png",
      price: 0.04,
      rating: 4.9,
      uses: 1156,
      category: "landscape",
      tags: ["landscape", "nature", "mountains"],
      description: "Paint breathtaking landscapes and natural scenes",
      createdAt: "2024-01-08",
      trending: false,
    },
    {
      id: "5",
      name: "3D Render Master",
      creator: "3DArtist",
      image: "/placeholder-u58j9.png",
      price: 0.06,
      rating: 4.6,
      uses: 523,
      category: "3d",
      tags: ["3d", "render", "objects"],
      description: "Generate photorealistic 3D renders and objects",
      createdAt: "2024-01-05",
      trending: false,
    },
    {
      id: "6",
      name: "Photography Style AI",
      creator: "PhotoPro",
      image: "/professional-photography-studio.png",
      price: 0.08,
      rating: 4.8,
      uses: 789,
      category: "photography",
      tags: ["photography", "professional", "realistic"],
      description: "Create professional-quality photographs in various styles",
      createdAt: "2024-01-03",
      trending: true,
    },
  ]

  // Filter and sort models
  const filteredModels = useMemo(() => {
    const filtered = allModels.filter((model) => {
      // Category filter
      if (selectedCategory !== "all" && model.category !== selectedCategory) {
        return false
      }

      // Price filter
      if (model.price < priceRange[0] || model.price > priceRange[1]) {
        return false
      }

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        return (
          model.name.toLowerCase().includes(query) ||
          model.creator.toLowerCase().includes(query) ||
          model.tags.some((tag) => tag.toLowerCase().includes(query))
        )
      }

      return true
    })

    // Sort models
    switch (sortBy) {
      case "popularity":
        filtered.sort((a, b) => b.uses - a.uses)
        break
      case "newest":
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
    }

    return filtered
  }, [searchQuery, selectedCategory, sortBy, priceRange])

  // Pagination
  const totalPages = Math.ceil(filteredModels.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedModels = filteredModels.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-xl font-semibold text-foreground">{filteredModels.length} Models Found</h2>
          {searchQuery && <Badge variant="outline">Searching for "{searchQuery}"</Badge>}
        </div>

        <div className="flex items-center space-x-2">
          {/* View Mode Toggle */}
          <div className="flex items-center border border-border rounded-lg p-1">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className="h-8 w-8 p-0"
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="h-8 w-8 p-0"
            >
              <List className="w-4 h-4" />
            </Button>
          </div>

          {/* Items per page */}
          <select
            value={itemsPerPage}
            onChange={(e) => setItemsPerPage(Number(e.target.value))}
            className="px-3 py-1 border border-border rounded-lg bg-background text-foreground text-sm"
          >
            <option value={12}>12 per page</option>
            <option value={24}>24 per page</option>
            <option value={48}>48 per page</option>
          </select>
        </div>
      </div>

      {/* Models Grid/List */}
      {paginatedModels.length > 0 ? (
        <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
          {paginatedModels.map((model) => (
            <ModelCard key={model.id} model={model} viewMode={viewMode} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Grid className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">No models found</h3>
          <p className="text-muted-foreground">Try adjusting your filters or search terms</p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center space-x-2 pt-8">
          <Button
            variant="outline"
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </Button>

          <div className="flex items-center space-x-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const page = i + 1
              return (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  className="w-10 h-10 p-0"
                >
                  {page}
                </Button>
              )
            })}
            {totalPages > 5 && (
              <>
                <span className="text-muted-foreground">...</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(totalPages)}
                  className="w-10 h-10 p-0"
                >
                  {totalPages}
                </Button>
              </>
            )}
          </div>

          <Button
            variant="outline"
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  )
}
