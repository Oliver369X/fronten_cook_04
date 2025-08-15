"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { History, Download } from "lucide-react"

interface ImageHistoryProps {
  images: string[]
  onImageSelect: (image: string) => void
}

export function ImageHistory({ images, onImageSelect }: ImageHistoryProps) {
  if (images.length === 0) {
    return (
      <Card className="bg-card border-border">
        <CardContent className="p-4 text-center">
          <History className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No images generated yet</p>
          <p className="text-sm text-muted-foreground mt-2">Your generation history will appear here</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center justify-between">
          <span className="flex items-center">
            <History className="w-5 h-5 mr-2 text-primary" />
            History
          </span>
          <Badge variant="outline">{images.length}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {images.map((image, index) => (
            <div key={index} className="group relative">
              <div
                className="aspect-square bg-muted rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all"
                onClick={() => onImageSelect(image)}
              >
                <img
                  src={image || "/placeholder.svg"}
                  alt={`Generated image ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Hover Actions */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center space-x-2">
                <Button size="sm" variant="secondary" onClick={() => onImageSelect(image)}>
                  Select
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={(e) => {
                    e.stopPropagation()
                    // Download functionality
                    const link = document.createElement("a")
                    link.href = image
                    link.download = `generated-image-${index + 1}.png`
                    link.click()
                  }}
                >
                  <Download className="w-4 h-4" />
                </Button>
              </div>

              <div className="absolute top-2 left-2">
                <Badge className="bg-background/80 text-foreground text-xs">#{images.length - index}</Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
