"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Filter, TrendingUp, Clock, Heart, Eye } from "lucide-react"

interface GalleryFiltersProps {
  selectedModel: string
  onModelChange: (model: string) => void
  selectedCreator: string
  onCreatorChange: (creator: string) => void
  sortBy: string
  onSortChange: (sort: string) => void
}

export function GalleryFilters({
  selectedModel,
  onModelChange,
  selectedCreator,
  onCreatorChange,
  sortBy,
  onSortChange,
}: GalleryFiltersProps) {
  const aiModels = [
    { id: "all", name: "All Models", count: 12847 },
    { id: "cyberpunk-portrait", name: "Cyberpunk Portrait AI", count: 3421 },
    { id: "anime-style", name: "Anime Style Generator", count: 2876 },
    { id: "abstract-art", name: "Abstract Art Engine", count: 2134 },
    { id: "landscape-painter", name: "Landscape Painter AI", count: 1987 },
    { id: "photography-style", name: "Photography Style AI", count: 1654 },
    { id: "3d-render", name: "3D Render Master", count: 775 },
  ]

  const topCreators = [
    { id: "all", name: "All Creators", count: 12847 },
    { id: "digital-artist", name: "DigitalArtist", count: 234 },
    { id: "anime-creator", name: "AnimeCreator", count: 189 },
    { id: "abstract-master", name: "AbstractMaster", count: 156 },
    { id: "nature-lover", name: "NatureLover", count: 143 },
    { id: "photo-pro", name: "PhotoPro", count: 128 },
  ]

  const sortOptions = [
    { id: "recent", name: "Most Recent", icon: Clock },
    { id: "popular", name: "Most Popular", icon: TrendingUp },
    { id: "liked", name: "Most Liked", icon: Heart },
    { id: "viewed", name: "Most Viewed", icon: Eye },
  ]

  return (
    <Card className="bg-card border-border sticky top-24">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center">
          <Filter className="w-5 h-5 mr-2 text-primary" />
          Filters
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* AI Model Filter */}
        <div>
          <Label className="text-foreground font-medium mb-3 block">AI Model Used</Label>
          <Select value={selectedModel} onValueChange={onModelChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select model" />
            </SelectTrigger>
            <SelectContent>
              {aiModels.map((model) => (
                <SelectItem key={model.id} value={model.id}>
                  <div className="flex items-center justify-between w-full">
                    <span>{model.name}</span>
                    <Badge variant="outline" className="ml-2 text-xs">
                      {model.count}
                    </Badge>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Creator Filter */}
        <div>
          <Label className="text-foreground font-medium mb-3 block">Creator</Label>
          <Select value={selectedCreator} onValueChange={onCreatorChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select creator" />
            </SelectTrigger>
            <SelectContent>
              {topCreators.map((creator) => (
                <SelectItem key={creator.id} value={creator.id}>
                  <div className="flex items-center justify-between w-full">
                    <span>{creator.name}</span>
                    <Badge variant="outline" className="ml-2 text-xs">
                      {creator.count}
                    </Badge>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Sort By */}
        <div>
          <Label className="text-foreground font-medium mb-3 block">Sort By</Label>
          <RadioGroup value={sortBy} onValueChange={onSortChange}>
            {sortOptions.map((option) => (
              <div key={option.id} className="flex items-center space-x-2">
                <RadioGroupItem value={option.id} id={option.id} />
                <Label htmlFor={option.id} className="flex items-center cursor-pointer">
                  <option.icon className="w-4 h-4 mr-2 text-muted-foreground" />
                  {option.name}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <Separator />

        {/* Quick Filters */}
        <div>
          <Label className="text-foreground font-medium mb-3 block">Quick Filters</Label>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
              Trending Today
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
              Featured
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
              NFT Minted
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
              High Resolution
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
