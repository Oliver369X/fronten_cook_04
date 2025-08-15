"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Zap, ImageIcon, Palette } from "lucide-react"

interface ModelSelectionProps {
  data: any
  onComplete: (data: any) => void
  onBack: () => void
  canGoBack: boolean
}

export function ModelSelection({ data, onComplete }: ModelSelectionProps) {
  const [selectedModel, setSelectedModel] = useState(data.selectedModel)

  const baseModels = [
    {
      id: "stable-diffusion-2.1",
      name: "Stable Diffusion 2.1",
      description: "High-quality image generation with excellent prompt following",
      category: "General Purpose",
      icon: ImageIcon,
      features: ["512x512 resolution", "Fast training", "Versatile styles"],
      recommended: true,
    },
    {
      id: "stable-diffusion-xl",
      name: "Stable Diffusion XL",
      description: "Latest model with improved quality and higher resolution output",
      category: "High Resolution",
      icon: Zap,
      features: ["1024x1024 resolution", "Better details", "Improved coherence"],
      recommended: false,
    },
    {
      id: "midjourney-style",
      name: "Artistic Style Base",
      description: "Optimized for artistic and creative image generation",
      category: "Artistic",
      icon: Palette,
      features: ["Artistic styles", "Creative freedom", "Unique aesthetics"],
      recommended: false,
    },
  ]

  const handleModelSelect = (model: any) => {
    setSelectedModel(model)
  }

  const handleContinue = () => {
    if (selectedModel) {
      onComplete({ selectedModel })
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Choose a Base Model</h3>
        <p className="text-muted-foreground">
          Select the foundation AI model that best fits your creative vision. You'll fine-tune this model with your own
          dataset.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {baseModels.map((model) => (
          <Card
            key={model.id}
            className={`cursor-pointer transition-all duration-200 hover:border-primary/50 ${
              selectedModel?.id === model.id ? "border-primary bg-primary/5" : "border-border"
            }`}
            onClick={() => handleModelSelect(model)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <model.icon className="w-8 h-8 text-primary" />
                {model.recommended && <Badge className="bg-secondary text-secondary-foreground">Recommended</Badge>}
              </div>
              <CardTitle className="text-lg">{model.name}</CardTitle>
              <Badge variant="outline" className="w-fit">
                {model.category}
              </Badge>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm mb-4">{model.description}</p>
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">Features:</p>
                <ul className="space-y-1">
                  {model.features.map((feature, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-center">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedModel && (
        <div className="bg-muted/30 rounded-lg p-4">
          <h4 className="font-medium text-foreground mb-2">Selected Model</h4>
          <div className="flex items-center space-x-3">
            <selectedModel.icon className="w-6 h-6 text-primary" />
            <div>
              <p className="font-medium text-foreground">{selectedModel.name}</p>
              <p className="text-sm text-muted-foreground">{selectedModel.description}</p>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <Button
          onClick={handleContinue}
          disabled={!selectedModel}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          Continue to Dataset Upload
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}
