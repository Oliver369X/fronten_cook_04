"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Zap, Star } from "lucide-react"

interface ModelSelectorProps {
  selectedModel: string
  onModelChange: (model: string) => void
}

export function ModelSelector({ selectedModel, onModelChange }: ModelSelectorProps) {
  const availableModels = [
    {
      id: "cyberpunk-portrait",
      name: "Cyberpunk Portrait AI",
      creator: "DigitalArtist",
      price: "0.05 ETH",
      rating: 4.9,
      category: "Portrait",
    },
    {
      id: "anime-style",
      name: "Anime Style Generator",
      creator: "AnimeCreator",
      price: "0.03 ETH",
      rating: 4.8,
      category: "Anime",
    },
    {
      id: "abstract-art",
      name: "Abstract Art Engine",
      creator: "AbstractMaster",
      price: "0.07 ETH",
      rating: 4.7,
      category: "Abstract",
    },
    {
      id: "landscape-painter",
      name: "Landscape Painter AI",
      creator: "NatureLover",
      price: "0.04 ETH",
      rating: 4.9,
      category: "Landscape",
    },
  ]

  const currentModel = availableModels.find((m) => m.id === selectedModel)

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center">
          <Zap className="w-5 h-5 mr-2 text-primary" />
          AI Model
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select value={selectedModel} onValueChange={onModelChange}>
          <SelectTrigger>
            <SelectValue placeholder="Select a model" />
          </SelectTrigger>
          <SelectContent>
            {availableModels.map((model) => (
              <SelectItem key={model.id} value={model.id}>
                <div className="flex items-center justify-between w-full">
                  <span>{model.name}</span>
                  <Badge variant="outline" className="ml-2">
                    {model.category}
                  </Badge>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {currentModel && (
          <div className="bg-muted/30 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-foreground">{currentModel.name}</h4>
              <div className="flex items-center space-x-1">
                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                <span className="text-xs text-muted-foreground">{currentModel.rating}</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-2">by {currentModel.creator}</p>
            <div className="flex items-center justify-between">
              <Badge className="bg-primary/20 text-primary">{currentModel.category}</Badge>
              <span className="text-sm font-medium text-primary">{currentModel.price}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
