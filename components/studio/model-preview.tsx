"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { NFTMint } from "@/components/web3/nft-mint"
import { ArrowLeft, Sparkles, Download, Share } from "lucide-react"

interface ModelPreviewProps {
  data: any
  onComplete: (data: any) => void
  onBack: () => void
  canGoBack: boolean
}

export function ModelPreview({ data, onBack, canGoBack }: ModelPreviewProps) {
  const [testPrompt, setTestPrompt] = useState("A beautiful landscape in the style of my model")
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const generateTestImage = () => {
    setIsGenerating(true)
    // Simulate image generation
    setTimeout(() => {
      setGeneratedImage("/ai-generated-art.png")
      setIsGenerating(false)
    }, 3000)
  }

  const handleMintComplete = (tokenId: string) => {
    console.log("Model minted with token ID:", tokenId)
    // Navigate to marketplace or dashboard
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Test & Preview Your Model</h3>
        <p className="text-muted-foreground">
          Test your fine-tuned model to ensure it meets your expectations. Once satisfied, you can mint it as an NFT.
        </p>
      </div>

      {/* Model Info */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg flex items-center justify-between">
            <span className="flex items-center">
              <Sparkles className="w-5 h-5 mr-2 text-primary" />
              {data.modelConfig?.name}
            </span>
            <Badge className="bg-green-500/20 text-green-500 border-green-500/50">Training Complete</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">{data.modelConfig?.description}</p>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Base Model:</span>
              <p className="font-medium text-foreground">{data.selectedModel?.name}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Training Steps:</span>
              <p className="font-medium text-foreground">{data.modelConfig?.trainingSteps}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Dataset Size:</span>
              <p className="font-medium text-foreground">{data.uploadedDataset?.length} images</p>
            </div>
            <div>
              <span className="text-muted-foreground">Model ID:</span>
              <p className="font-medium text-foreground">{data.trainedModel?.id}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Test Generation */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Test Your Model</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="test-prompt" className="text-foreground">
              Test Prompt
            </Label>
            <Textarea
              id="test-prompt"
              value={testPrompt}
              onChange={(e) => setTestPrompt(e.target.value)}
              placeholder="Enter a prompt to test your model..."
              className="mt-1"
              rows={3}
            />
          </div>

          <Button
            onClick={generateTestImage}
            disabled={isGenerating || !testPrompt.trim()}
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
          >
            {isGenerating ? "Generating..." : "Generate Test Image"}
            <Sparkles className="w-4 h-4 ml-2" />
          </Button>

          {/* Generated Image */}
          {(generatedImage || isGenerating) && (
            <div className="mt-6">
              <Label className="text-foreground mb-2 block">Generated Result</Label>
              <div className="aspect-square max-w-md mx-auto bg-muted rounded-lg overflow-hidden">
                {isGenerating ? (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                      <p className="text-muted-foreground">Generating image...</p>
                    </div>
                  </div>
                ) : (
                  <img src={generatedImage || ""} alt="Generated test image" className="w-full h-full object-cover" />
                )}
              </div>

              {generatedImage && (
                <div className="flex justify-center space-x-2 mt-4">
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* NFT Mint */}
      <NFTMint
        modelName={data.modelConfig?.name || "Untitled Model"}
        modelDescription={data.modelConfig?.description || ""}
        modelImage={generatedImage || "/ai-generated-art.png"}
        onMintComplete={handleMintComplete}
      />

      {/* Navigation */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack} disabled={!canGoBack} className="border-border bg-transparent">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Configuration
        </Button>

        <Button variant="outline" className="border-border bg-transparent">
          Save as Draft
        </Button>
      </div>
    </div>
  )
}
