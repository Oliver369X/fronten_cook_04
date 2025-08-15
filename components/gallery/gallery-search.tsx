"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Grid, LayoutGrid } from "lucide-react"

interface GallerySearchProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  viewMode: "masonry" | "grid"
  onViewModeChange: (mode: "masonry" | "grid") => void
}

export function GallerySearch({ searchQuery, onSearchChange, viewMode, onViewModeChange }: GallerySearchProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="relative flex-1 max-w-2xl">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search artworks, prompts, or creators..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 h-12 text-lg"
        />
      </div>

      <div className="flex items-center space-x-2 ml-4">
        <div className="flex items-center border border-border rounded-lg p-1">
          <Button
            variant={viewMode === "masonry" ? "default" : "ghost"}
            size="sm"
            onClick={() => onViewModeChange("masonry")}
            className="h-8 px-3"
          >
            <LayoutGrid className="w-4 h-4 mr-1" />
            Masonry
          </Button>
          <Button
            variant={viewMode === "grid" ? "default" : "ghost"}
            size="sm"
            onClick={() => onViewModeChange("grid")}
            className="h-8 px-3"
          >
            <Grid className="w-4 h-4 mr-1" />
            Grid
          </Button>
        </div>
      </div>
    </div>
  )
}
