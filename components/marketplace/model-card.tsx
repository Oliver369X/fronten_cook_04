"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Eye, Zap, TrendingUp, Heart } from "lucide-react"

interface Model {
  id: string
  name: string
  creator: string
  image: string
  price: number
  rating: number
  uses: number
  category: string
  tags: string[]
  description: string
  createdAt: string
  trending: boolean
}

interface ModelCardProps {
  model: Model
  viewMode: "grid" | "list"
}

export function ModelCard({ model, viewMode }: ModelCardProps) {
  if (viewMode === "list") {
    return (
      <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300 group">
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <img
                src={model.image || "/placeholder.svg"}
                alt={model.name}
                className="w-20 h-20 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
              />
              {model.trending && (
                <Badge className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Hot
                </Badge>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div>
                  <Link href={`/marketplace/${model.id}`}>
                    <h3 className="font-semibold text-foreground hover:text-primary transition-colors truncate">
                      {model.name}
                    </h3>
                  </Link>
                  <p className="text-sm text-muted-foreground">by {model.creator}</p>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{model.description}</p>
                </div>

                <div className="text-right ml-4">
                  <div className="text-lg font-bold text-primary">{model.price} ETH</div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Star className="w-3 h-3 text-yellow-400 fill-current mr-1" />
                      {model.rating}
                    </div>
                    <div className="flex items-center">
                      <Eye className="w-3 h-3 mr-1" />
                      {model.uses}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-xs">
                    {model.category}
                  </Badge>
                  {model.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button size="sm" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                    <Zap className="w-4 h-4 mr-2" />
                    Use Model
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300 group overflow-hidden">
      <div className="relative">
        <Link href={`/marketplace/${model.id}`}>
          <img
            src={model.image || "/placeholder.svg"}
            alt={model.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        {model.trending && (
          <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
            <TrendingUp className="w-3 h-3 mr-1" />
            Trending
          </Badge>
        )}

        <Badge className="absolute top-3 right-3 bg-background/80 text-foreground">{model.category}</Badge>

        <div className="absolute bottom-3 right-3 flex items-center space-x-1 bg-black/50 rounded-full px-2 py-1">
          <Star className="w-3 h-3 text-yellow-400 fill-current" />
          <span className="text-xs text-white">{model.rating}</span>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">View Details</Button>
        </div>
      </div>

      <CardContent className="p-4">
        <Link href={`/marketplace/${model.id}`}>
          <h3 className="font-semibold text-foreground mb-1 truncate hover:text-primary transition-colors">
            {model.name}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground mb-3">by {model.creator}</p>

        <div className="flex items-center justify-between mb-4">
          <span className="text-lg font-bold text-primary">{model.price} ETH</span>
          <div className="flex items-center space-x-1 text-muted-foreground">
            <Eye className="w-4 h-4" />
            <span className="text-sm">{model.uses}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2 mb-4">
          {model.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
            <Heart className="w-4 h-4 mr-2" />
            Save
          </Button>
          <Button size="sm" className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground">
            <Zap className="w-4 h-4 mr-2" />
            Use Model
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
