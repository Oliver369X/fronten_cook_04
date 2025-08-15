"use client"

import React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Pencil, Eraser, Square, Circle, Type, Undo, Redo, Trash2, Layers } from "lucide-react"

interface CanvasEditorProps {
  currentImage: string | null
  isGenerating: boolean
  onImageUpdate: (image: string) => void
}

export function CanvasEditor({ currentImage, isGenerating, onImageUpdate }: CanvasEditorProps) {
  const [selectedTool, setSelectedTool] = useState<string>("pencil")
  const [brushSize, setBrushSize] = useState(5)
  const [isDrawing, setIsDrawing] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [canvasHistory, setCanvasHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)

  const tools = [
    { id: "pencil", icon: Pencil, label: "Pencil" },
    { id: "eraser", icon: Eraser, label: "Eraser" },
    { id: "rectangle", icon: Square, label: "Rectangle" },
    { id: "circle", icon: Circle, label: "Circle" },
    { id: "text", icon: Type, label: "Text" },
  ]

  const brushSizes = [2, 5, 10, 20, 30]

  useEffect(() => {
    if (currentImage && canvasRef.current) {
      const canvas = canvasRef.current
      const ctx = canvas.getContext("2d")
      if (ctx) {
        const img = new Image()
        img.crossOrigin = "anonymous"
        img.onload = () => {
          canvas.width = img.width
          canvas.height = img.height
          ctx.drawImage(img, 0, 0)
          saveToHistory()
        }
        img.src = currentImage
      }
    }
  }, [currentImage])

  const saveToHistory = () => {
    if (canvasRef.current) {
      const dataURL = canvasRef.current.toDataURL()
      const newHistory = canvasHistory.slice(0, historyIndex + 1)
      newHistory.push(dataURL)
      setCanvasHistory(newHistory)
      setHistoryIndex(newHistory.length - 1)
    }
  }

  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1)
      restoreFromHistory(historyIndex - 1)
    }
  }

  const redo = () => {
    if (historyIndex < canvasHistory.length - 1) {
      setHistoryIndex(historyIndex + 1)
      restoreFromHistory(historyIndex + 1)
    }
  }

  const restoreFromHistory = (index: number) => {
    if (canvasRef.current && canvasHistory[index]) {
      const canvas = canvasRef.current
      const ctx = canvas.getContext("2d")
      if (ctx) {
        const img = new Image()
        img.onload = () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height)
          ctx.drawImage(img, 0, 0)
        }
        img.src = canvasHistory[index]
      }
    }
  }

  const clearCanvas = () => {
    if (canvasRef.current) {
      const canvas = canvasRef.current
      const ctx = canvas.getContext("2d")
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        saveToHistory()
      }
    }
  }

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true)
    draw(e)
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.lineWidth = brushSize
    ctx.lineCap = "round"

    if (selectedTool === "pencil") {
      ctx.globalCompositeOperation = "source-over"
      ctx.strokeStyle = "#dc2626" // Primary color
    } else if (selectedTool === "eraser") {
      ctx.globalCompositeOperation = "destination-out"
    }

    ctx.lineTo(x, y)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false)
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext("2d")
        if (ctx) {
          ctx.beginPath()
        }
        saveToHistory()
      }
    }
  }

  const getSelectedToolIcon = () => {
    const tool = tools.find((t) => t.id === selectedTool)
    return tool ? tool.icon : null
  }

  const getSelectedToolLabel = () => {
    const tool = tools.find((t) => t.id === selectedTool)
    return tool ? tool.label : ""
  }

  return (
    <div className="space-y-4">
      {/* Drawing Tools */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {tools.map((tool) => (
            <Button
              key={tool.id}
              variant={selectedTool === tool.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedTool(tool.id)}
              className={selectedTool === tool.id ? "bg-primary text-primary-foreground" : ""}
            >
              {React.createElement(tool.icon, { className: "w-4 h-4" })}
            </Button>
          ))}

          <Separator orientation="vertical" className="h-6" />

          {/* Brush Size */}
          <div className="flex items-center space-x-1">
            {brushSizes.map((size) => (
              <Button
                key={size}
                variant={brushSize === size ? "default" : "outline"}
                size="sm"
                onClick={() => setBrushSize(size)}
                className={`w-8 h-8 p-0 ${brushSize === size ? "bg-secondary text-secondary-foreground" : ""}`}
              >
                <div
                  className="rounded-full bg-current"
                  style={{ width: `${Math.min(size, 12)}px`, height: `${Math.min(size, 12)}px` }}
                />
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={undo} disabled={historyIndex <= 0}>
            <Undo className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={redo} disabled={historyIndex >= canvasHistory.length - 1}>
            <Redo className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={clearCanvas}>
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="relative">
        <Card className="bg-muted/30 border-border overflow-hidden">
          <div className="aspect-square max-w-full mx-auto bg-white rounded-lg overflow-hidden relative">
            {isGenerating ? (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-muted-foreground">Generating your image...</p>
                  <p className="text-sm text-muted-foreground mt-2">This may take a few moments</p>
                </div>
              </div>
            ) : currentImage ? (
              <canvas
                ref={canvasRef}
                className="max-w-full max-h-full cursor-crosshair"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <Layers className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Generate an image to start editing</p>
                  <p className="text-sm text-muted-foreground mt-2">Use the prompt panel to create your first image</p>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Tool Info */}
        {currentImage && (
          <div className="absolute top-4 left-4">
            <Badge className="bg-background/80 text-foreground border-border">
              {(() => {
                const IconComponent = getSelectedToolIcon()
                return IconComponent ? <IconComponent className="w-3 h-3 mr-1" /> : null
              })()}
              {getSelectedToolLabel()} - {brushSize}px
            </Badge>
          </div>
        )}
      </div>

      {/* Canvas Info */}
      {currentImage && (
        <div className="text-center text-sm text-muted-foreground">
          <p>Click and drag to draw • Use tools above to edit your image • Changes are saved automatically</p>
        </div>
      )}
    </div>
  )
}
