"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ArrowRight, ArrowLeft, Upload, X, ImageIcon, AlertCircle } from "lucide-react"
import { useDropzone } from "react-dropzone"

interface DatasetUploadProps {
  data: any
  onComplete: (data: any) => void
  onBack: () => void
  canGoBack: boolean
}

export function DatasetUpload({ data, onComplete, onBack, canGoBack }: DatasetUploadProps) {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>(data.uploadedDataset || [])
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const imageFiles = acceptedFiles.filter((file) => file.type.startsWith("image/"))
    setUploadedFiles((prev) => [...prev, ...imageFiles])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".webp"],
    },
    multiple: true,
  })

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const simulateUpload = () => {
    setIsUploading(true)
    setUploadProgress(0)

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const handleContinue = () => {
    if (uploadedFiles.length >= 10) {
      simulateUpload()
      setTimeout(() => {
        onComplete({ uploadedDataset: uploadedFiles })
      }, 2500)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Upload Training Dataset</h3>
        <p className="text-muted-foreground">
          Upload 10-100 high-quality images that represent the style or subject you want to fine-tune. The more diverse
          and high-quality your dataset, the better your model will perform.
        </p>
      </div>

      {/* Upload Guidelines */}
      <Card className="bg-muted/30 border-border">
        <CardContent className="p-4">
          <h4 className="font-medium text-foreground mb-3 flex items-center">
            <AlertCircle className="w-4 h-4 mr-2 text-primary" />
            Dataset Guidelines
          </h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start">
              <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 mt-2" />
              <span>
                <strong>Quantity:</strong> Upload 10-100 images (minimum 10 required)
              </span>
            </li>
            <li className="flex items-start">
              <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 mt-2" />
              <span>
                <strong>Quality:</strong> High resolution (512x512 or higher recommended)
              </span>
            </li>
            <li className="flex items-start">
              <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 mt-2" />
              <span>
                <strong>Diversity:</strong> Include various angles, lighting, and compositions
              </span>
            </li>
            <li className="flex items-start">
              <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 mt-2" />
              <span>
                <strong>Format:</strong> PNG, JPG, JPEG, or WebP files
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Upload Area */}
      <Card
        {...getRootProps()}
        className={`border-2 border-dashed cursor-pointer transition-colors ${
          isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
        }`}
      >
        <CardContent className="p-8 text-center">
          <input {...getInputProps()} />
          <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h4 className="text-lg font-medium text-foreground mb-2">
            {isDragActive ? "Drop images here" : "Drag & drop images here"}
          </h4>
          <p className="text-muted-foreground mb-4">or click to browse your files</p>
          <Button variant="outline" className="border-border bg-transparent">
            Browse Files
          </Button>
        </CardContent>
      </Card>

      {/* Upload Progress */}
      {isUploading && (
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Uploading dataset...</span>
              <span className="text-sm text-muted-foreground">{uploadProgress}%</span>
            </div>
            <Progress value={uploadProgress} className="h-2" />
          </CardContent>
        </Card>
      )}

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <div>
          <h4 className="font-medium text-foreground mb-3">Uploaded Images ({uploadedFiles.length})</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {uploadedFiles.map((file, index) => (
              <div key={index} className="relative group">
                <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                  <img
                    src={URL.createObjectURL(file) || "/placeholder.svg"}
                    alt={`Upload ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  onClick={() => removeFile(index)}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-destructive rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-3 h-3 text-destructive-foreground" />
                </button>
                <div className="absolute bottom-1 left-1 right-1 bg-black/50 rounded text-xs text-white p-1 truncate">
                  {file.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Status */}
      {uploadedFiles.length > 0 && (
        <Card
          className={`border ${uploadedFiles.length >= 10 ? "border-green-500/50 bg-green-500/5" : "border-yellow-500/50 bg-yellow-500/5"}`}
        >
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <ImageIcon className={`w-4 h-4 ${uploadedFiles.length >= 10 ? "text-green-500" : "text-yellow-500"}`} />
              <span className="text-sm font-medium text-foreground">
                {uploadedFiles.length >= 10
                  ? `Ready to proceed with ${uploadedFiles.length} images`
                  : `Need ${10 - uploadedFiles.length} more images (minimum 10 required)`}
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack} disabled={!canGoBack} className="border-border bg-transparent">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Model Selection
        </Button>
        <Button
          onClick={handleContinue}
          disabled={uploadedFiles.length < 10 || isUploading}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          Continue to Configuration
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}
