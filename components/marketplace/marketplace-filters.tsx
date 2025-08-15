"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Filter, TrendingUp, Clock, DollarSign } from "lucide-react"

interface MarketplaceFiltersProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
  sortBy: string
  onSortChange: (sort: string) => void
  priceRange: number[]
  onPriceRangeChange: (range: number[]) => void
}

export function MarketplaceFilters({
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  priceRange,
  onPriceRangeChange,
}: MarketplaceFiltersProps) {
  const categories = [
    { id: "all", name: "All Categories", count: 2847 },
    { id: "portrait", name: "Portrait", count: 892 },
    { id: "anime", name: "Anime", count: 634 },
    { id: "landscape", name: "Landscape", count: 567 },
    { id: "abstract", name: "Abstract", count: 423 },
    { id: "cyberpunk", name: "Cyberpunk", count: 331 },
    { id: "3d", name: "3D Art", count: 289 },
    { id: "photography", name: "Photography", count: 234 },
  ]

  const sortOptions = [
    { id: "popularity", name: "Most Popular", icon: TrendingUp },
    { id: "newest", name: "Newest", icon: Clock },
    { id: "price-low", name: "Price: Low to High", icon: DollarSign },
    { id: "price-high", name: "Price: High to Low", icon: DollarSign },
    { id: "rating", name: "Highest Rated", icon: TrendingUp },
  ]

  return (
    <div className="space-y-6">
      {/* Categories */}
      <Card className="bg-card border-border sticky top-24">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <Filter className="w-5 h-5 mr-2 text-primary" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Categories */}
          <div>
            <Label className="text-foreground font-medium mb-3 block">Category</Label>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => onCategoryChange(category.id)}
                  className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-colors ${
                    selectedCategory === category.id
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "hover:bg-muted/50 text-muted-foreground"
                  }`}
                >
                  <span className="text-sm">{category.name}</span>
                  <Badge variant="outline" className="text-xs">
                    {category.count}
                  </Badge>
                </button>
              ))}
            </div>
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

          {/* Price Range */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <Label className="text-foreground font-medium">Price Range (ETH)</Label>
              <span className="text-sm text-muted-foreground">
                {priceRange[0].toFixed(2)} - {priceRange[1].toFixed(2)} ETH
              </span>
            </div>
            <Slider
              value={priceRange}
              onValueChange={onPriceRangeChange}
              max={1}
              min={0}
              step={0.01}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>0 ETH</span>
              <span>1+ ETH</span>
            </div>
          </div>

          <Separator />

          {/* Quick Filters */}
          <div>
            <Label className="text-foreground font-medium mb-3 block">Quick Filters</Label>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
                Trending
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
                New Today
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
                Top Rated
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
                Free to Use
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
