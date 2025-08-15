"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { PromptPanel } from "./prompt-panel"
import { ParameterPanel } from "./parameter-panel"
import { ModelSelector } from "./model-selector"
import { CanvasEditor } from "./canvas-editor"
import { ImageHistory } from "./image-history"
import { GenerationActions } from "./generation-actions"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Palette, Settings, History, Zap } from "lucide-react"

export function PlaygroundInterface() {
  const [currentImage, setCurrentImage] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImages, setGeneratedImages] = useState<string[]>([])
  const [selectedModel, setSelectedModel] = useState("cyberpunk-portrait")
  const [prompt, setPrompt] = useState("")
  const [negativePrompt, setNegativePrompt] = useState("")
  const [parameters, setParameters] = useState({
    steps: 50,
    guidance: 7.5,
    seed: -1,
    width: 512,
    height: 512,
  })

  const generateImage = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)

    // Simulate image generation
    setTimeout(() => {
      const newImage = `/placeholder.svg?height=${parameters.height}&width=${parameters.width}&query=${encodeURIComponent(prompt)}`
      setCurrentImage(newImage)
      setGeneratedImages((prev) => [newImage, ...prev])
      setIsGenerating(false)
    }, 3000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Sidebar - Controls */}
        <div className="lg:col-span-1 space-y-6">
          {/* Model Selector */}
          <ModelSelector selectedModel={selectedModel} onModelChange={setSelectedModel} />

          {/* Control Tabs */}
          <Tabs defaultValue="prompt" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="prompt" className="text-xs">
                <Zap className="w-4 h-4 mr-1" />
                Prompt
              </TabsTrigger>
              <TabsTrigger value="parameters" className="text-xs">
                <Settings className="w-4 h-4 mr-1" />
                Settings
              </TabsTrigger>
              <TabsTrigger value="history" className="text-xs">
                <History className="w-4 h-4 mr-1" />
                History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="prompt" className="mt-4">
              <PromptPanel
                prompt={prompt}
                negativePrompt={negativePrompt}
                onPromptChange={setPrompt}
                onNegativePromptChange={setNegativePrompt}
                onGenerate={generateImage}
                isGenerating={isGenerating}
              />
            </TabsContent>

            <TabsContent value="parameters" className="mt-4">
              <ParameterPanel parameters={parameters} onParametersChange={setParameters} />
            </TabsContent>

            <TabsContent value="history" className="mt-4">
              <ImageHistory images={generatedImages} onImageSelect={setCurrentImage} />
            </TabsContent>
          </Tabs>
        </div>

        {/* Main Canvas Area */}
        <div className="lg:col-span-2">
          <Card className="bg-card border-border h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-between">
                <span className="flex items-center">
                  <Palette className="w-5 h-5 mr-2 text-primary" />
                  Canvas & Editor
                </span>
                <GenerationActions currentImage={currentImage} />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CanvasEditor currentImage={currentImage} isGenerating={isGenerating} onImageUpdate={setCurrentImage} />
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar - Generation Info */}
        <div className="lg:col-span-1">
          <Card className="bg-card border-border sticky top-24">
            <CardHeader>
              <CardTitle className="text-lg">Generation Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {currentImage ? (
                <>
                  <div>
                    <h4 className="font-medium text-foreground mb-2">Current Prompt</h4>
                    <p className="text-sm text-muted-foreground bg-muted/30 rounded p-2">
                      {prompt || "No prompt entered"}
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-medium text-foreground mb-2">Parameters</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Model:</span>
                        <span className="text-foreground">{selectedModel}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Steps:</span>
                        <span className="text-foreground">{parameters.steps}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Guidance:</span>
                        <span className="text-foreground">{parameters.guidance}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Size:</span>
                        <span className="text-foreground">
                          {parameters.width}×{parameters.height}
                        </span>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <Zap className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Generate your first image to see details here</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
