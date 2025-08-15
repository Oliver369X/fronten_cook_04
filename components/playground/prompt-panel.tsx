"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, Wand2 } from "lucide-react"

interface PromptPanelProps {
  prompt: string
  negativePrompt: string
  onPromptChange: (prompt: string) => void
  onNegativePromptChange: (negativePrompt: string) => void
  onGenerate: () => void
  isGenerating: boolean
}

export function PromptPanel({
  prompt,
  negativePrompt,
  onPromptChange,
  onNegativePromptChange,
  onGenerate,
  isGenerating,
}: PromptPanelProps) {
  const promptSuggestions = [
    "A futuristic cityscape at sunset",
    "Portrait of a cyberpunk character",
    "Abstract geometric patterns",
    "Magical forest with glowing trees",
  ]

  return (
    <Card className="bg-card border-border">
      <CardContent className="p-4 space-y-4">
        <div>
          <Label htmlFor="prompt" className="text-foreground mb-2 block">
            Prompt
          </Label>
          <Textarea
            id="prompt"
            value={prompt}
            onChange={(e) => onPromptChange(e.target.value)}
            placeholder="Describe what you want to generate..."
            className="min-h-[100px] resize-none"
          />
        </div>

        <div>
          <Label htmlFor="negative-prompt" className="text-foreground mb-2 block">
            Negative Prompt
          </Label>
          <Textarea
            id="negative-prompt"
            value={negativePrompt}
            onChange={(e) => onNegativePromptChange(e.target.value)}
            placeholder="What you don't want in the image..."
            className="min-h-[60px] resize-none"
          />
        </div>

        <Button
          onClick={onGenerate}
          disabled={isGenerating || !prompt.trim()}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          size="lg"
        >
          {isGenerating ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Image
            </>
          )}
        </Button>

        <div>
          <Label className="text-foreground mb-2 block text-sm">Quick Prompts</Label>
          <div className="grid grid-cols-1 gap-2">
            {promptSuggestions.map((suggestion, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => onPromptChange(suggestion)}
                className="text-left justify-start h-auto py-2 px-3 text-xs"
              >
                <Wand2 className="w-3 h-3 mr-2 flex-shrink-0" />
                <span className="truncate">{suggestion}</span>
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
