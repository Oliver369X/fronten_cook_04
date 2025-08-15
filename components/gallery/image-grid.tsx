"use client"

import { useState, useMemo, useEffect } from "react"
import { ImageCard } from "./image-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Loader2 } from "lucide-react"
import { ImageIcon } from "lucide-react" // Added import for ImageIcon

interface ImageGridProps {
  searchQuery: string
  selectedModel: string
  selectedCreator: string
  sortBy: string
  viewMode: "masonry" | "grid"
}

export function ImageGrid({ searchQuery, selectedModel, selectedCreator, sortBy, viewMode }: ImageGridProps) {
  const [displayedItems, setDisplayedItems] = useState(20)
  const [isLoading, setIsLoading] = useState(false)

  // Mock data - in real app this would come from API
  const allImages = [
    {
      id: "1",
      title: "Neon Cyberpunk Warrior",
      creator: "DigitalArtist",
      creatorAvatar: "/placeholder.svg?height=32&width=32",
      image: "/cyberpunk-portrait.png",
      prompt: "A cyberpunk warrior with neon blue hair and glowing eyes in a futuristic city",
      model: "cyberpunk-portrait",
      modelName: "Cyberpunk Portrait AI",
      likes: 234,
      comments: 12,
      views: 1247,
      createdAt: "2024-01-15T10:30:00Z",
      tags: ["cyberpunk", "warrior", "neon", "futuristic"],
      isNFT: true,
      owner: "0x1234...5678",
      height: 400,
    },
    {
      id: "2",
      title: "Magical Anime Girl",
      creator: "AnimeCreator",
      creatorAvatar: "/placeholder.svg?height=32&width=32",
      image: "/diverse-anime-characters.png",
      prompt: "Anime girl with magical powers in an enchanted forest",
      model: "anime-style",
      modelName: "Anime Style Generator",
      likes: 189,
      comments: 8,
      views: 892,
      createdAt: "2024-01-14T15:45:00Z",
      tags: ["anime", "magical", "forest", "character"],
      isNFT: false,
      owner: null,
      height: 350,
    },
    {
      id: "3",
      title: "Abstract Geometric Dreams",
      creator: "AbstractMaster",
      creatorAvatar: "/placeholder.svg?height=32&width=32",
      image: "/abstract-geometric-art.png",
      prompt: "Colorful geometric patterns with flowing abstract shapes",
      model: "abstract-art",
      modelName: "Abstract Art Engine",
      likes: 156,
      comments: 15,
      views: 634,
      createdAt: "2024-01-13T09:20:00Z",
      tags: ["abstract", "geometric", "colorful", "patterns"],
      isNFT: true,
      owner: "0xabcd...efgh",
      height: 300,
    },
    {
      id: "4",
      title: "Mountain Sunrise Vista",
      creator: "NatureLover",
      creatorAvatar: "/placeholder.svg?height=32&width=32",
      image: "/majestic-mountain-vista.png",
      prompt: "Majestic mountain landscape at sunrise with golden light",
      model: "landscape-painter",
      modelName: "Landscape Painter AI",
      likes: 298,
      comments: 22,
      views: 1156,
      createdAt: "2024-01-12T07:15:00Z",
      tags: ["landscape", "mountains", "sunrise", "nature"],
      isNFT: true,
      owner: "0x9876...5432",
      height: 280,
    },
    {
      id: "5",
      title: "Professional Portrait Study",
      creator: "PhotoPro",
      creatorAvatar: "/placeholder.svg?height=32&width=32",
      image: "/professional-photography-studio.png",
      prompt: "Professional portrait photography with studio lighting",
      model: "photography-style",
      modelName: "Photography Style AI",
      likes: 167,
      comments: 9,
      views: 789,
      createdAt: "2024-01-11T14:30:00Z",
      tags: ["portrait", "professional", "studio", "photography"],
      isNFT: false,
      owner: null,
      height: 420,
    },
    {
      id: "6",
      title: "Futuristic Robot Design",
      creator: "TechArtist",
      creatorAvatar: "/placeholder.svg?height=32&width=32",
      image: "/placeholder.svg?height=380&width=300",
      prompt: "Sleek futuristic robot with glowing blue circuits",
      model: "cyberpunk-portrait",
      modelName: "Cyberpunk Portrait AI",
      likes: 203,
      comments: 18,
      views: 945,
      createdAt: "2024-01-10T11:45:00Z",
      tags: ["robot", "futuristic", "technology", "circuits"],
      isNFT: true,
      owner: "0x5555...7777",
      height: 380,
    },
  ]

  // Filter and sort images
  const filteredImages = useMemo(() => {
    const filtered = allImages.filter((image) => {
      // Model filter
      if (selectedModel !== "all" && image.model !== selectedModel) {
        return false
      }

      // Creator filter
      if (selectedCreator !== "all" && image.creator.toLowerCase().replace(/\s+/g, "-") !== selectedCreator) {
        return false
      }

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        return (
          image.title.toLowerCase().includes(query) ||
          image.creator.toLowerCase().includes(query) ||
          image.prompt.toLowerCase().includes(query) ||
          image.tags.some((tag) => tag.toLowerCase().includes(query))
        )
      }

      return true
    })

    // Sort images
    switch (sortBy) {
      case "recent":
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case "popular":
        filtered.sort((a, b) => b.views - a.views)
        break
      case "liked":
        filtered.sort((a, b) => b.likes - a.likes)
        break
      case "viewed":
        filtered.sort((a, b) => b.views - a.views)
        break
    }

    return filtered
  }, [searchQuery, selectedModel, selectedCreator, sortBy])

  const displayedImages = filteredImages.slice(0, displayedItems)

  const loadMore = () => {
    setIsLoading(true)
    setTimeout(() => {
      setDisplayedItems((prev) => prev + 20)
      setIsLoading(false)
    }, 1000)
  }

  // Reset displayed items when filters change
  useEffect(() => {
    setDisplayedItems(20)
  }, [searchQuery, selectedModel, selectedCreator, sortBy])

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-xl font-semibold text-foreground">{filteredImages.length} Artworks Found</h2>
          {searchQuery && <Badge variant="outline">Searching for "{searchQuery}"</Badge>}
        </div>
      </div>

      {/* Images Grid */}
      {displayedImages.length > 0 ? (
        <>
          <div
            className={
              viewMode === "masonry"
                ? "columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
                : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            }
          >
            {displayedImages.map((image) => (
              <ImageCard key={image.id} image={image} viewMode={viewMode} />
            ))}
          </div>

          {/* Load More */}
          {displayedItems < filteredImages.length && (
            <div className="text-center pt-8">
              <Button onClick={loadMore} disabled={isLoading} variant="outline" size="lg" className="bg-transparent">
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Loading...
                  </>
                ) : (
                  `Load More (${filteredImages.length - displayedItems} remaining)`
                )}
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <ImageIcon className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">No artworks found</h3>
          <p className="text-muted-foreground">Try adjusting your filters or search terms</p>
        </div>
      )}
    </div>
  )
}
