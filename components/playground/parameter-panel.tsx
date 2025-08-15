"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Shuffle } from "lucide-react"

interface ParameterPanelProps {
  parameters: {
    steps: number
    guidance: number
    seed: number
    width: number
    height: number
  }
  onParametersChange: (parameters: any) => void
}

export function ParameterPanel({ parameters, onParametersChange }: ParameterPanelProps) {
  const updateParameter = (key: string, value: number | number[]) => {
    const newValue = Array.isArray(value) ? value[0] : value
    onParametersChange({
      ...parameters,
      [key]: newValue,
    })
  }

  const randomizeSeed = () => {
    updateParameter("seed", Math.floor(Math.random() * 1000000))
  }

  const aspectRatios = [
    { label: "Square (1:1)", width: 512, height: 512 },
    { label: "Portrait (3:4)", width: 512, height: 683 },
    { label: "Landscape (4:3)", width: 683, height: 512 },
    { label: "Wide (16:9)", width: 768, height: 432 },
  ]

  return (
    <Card className="bg-card border-border">
      <CardContent className="p-4 space-y-6">
        {/* Inference Steps */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <Label className="text-foreground">Inference Steps</Label>
            <span className="text-sm text-muted-foreground">{parameters.steps}</span>
          </div>
          <Slider
            value={[parameters.steps]}
            onValueChange={(value) => updateParameter("steps", value)}
            max={100}
            min={10}
            step={5}
            className="w-full"
          />
          <p className="text-xs text-muted-foreground mt-1">More steps = higher quality but slower generation</p>
        </div>

        {/* Guidance Scale */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <Label className="text-foreground">Guidance Scale</Label>
            <span className="text-sm text-muted-foreground">{parameters.guidance}</span>
          </div>
          <Slider
            value={[parameters.guidance]}
            onValueChange={(value) => updateParameter("guidance", value)}
            max={20}
            min={1}
            step={0.5}
            className="w-full"
          />
          <p className="text-xs text-muted-foreground mt-1">How closely to follow the prompt</p>
        </div>

        {/* Seed */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <Label className="text-foreground">Seed</Label>
            <Button variant="outline" size="sm" onClick={randomizeSeed} className="h-6 px-2 bg-transparent">
              <Shuffle className="w-3 h-3" />
            </Button>
          </div>
          <div className="flex items-center space-x-2">
            <Slider
              value={[parameters.seed === -1 ? 0 : parameters.seed]}
              onValueChange={(value) => updateParameter("seed", value)}
              max={1000000}
              min={0}
              step={1}
              className="flex-1"
            />
            <span className="text-sm text-muted-foreground w-16 text-right">
              {parameters.seed === -1 ? "Random" : parameters.seed}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Controls randomness (-1 for random)</p>
        </div>

        {/* Aspect Ratio */}
        <div>
          <Label className="text-foreground mb-2 block">Aspect Ratio</Label>
          <Select
            value={`${parameters.width}x${parameters.height}`}
            onValueChange={(value) => {
              const ratio = aspectRatios.find((r) => `${r.width}x${r.height}` === value)
              if (ratio) {
                onParametersChange({
                  ...parameters,
                  width: ratio.width,
                  height: ratio.height,
                })
              }
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {aspectRatios.map((ratio) => (
                <SelectItem key={`${ratio.width}x${ratio.height}`} value={`${ratio.width}x${ratio.height}`}>
                  {ratio.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}
