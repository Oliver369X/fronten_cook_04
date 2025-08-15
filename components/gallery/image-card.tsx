"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, MessageCircle, Eye, Share, Download, ExternalLink } from "lucide-react"

interface Image {
  id: string
  title: string
  creator: string
  creatorAvatar: string
  image: string
  prompt: string
  model: string
  modelName: string
  likes: number
  comments: number
  views: number
  createdAt: string
  tags: string[]
  isNFT: boolean
  owner: string | null
  height: number
}

interface ImageCardProps {
  image: Image
  viewMode: "masonry" | "grid"
}

export function ImageCard({ image, viewMode }: ImageCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [showActions, setShowActions] = useState(false)

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsLiked(!isLiked)
  }

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (navigator.share) {
      navigator.share({
        title: image.title,
        text: `Check out this amazing AI artwork: ${image.title}`,
        url: `/gallery/${image.id}`,
      })
    }
  }

  const handleDownload = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const link = document.createElement("a")
    link.href = image.image
    link.download = `${image.title.replace(/\s+/g, "-").toLowerCase()}.png`
    link.click()
  }

  return (
    <Card
      className={`bg-card border-border hover:border-primary/50 transition-all duration-300 group overflow-hidden ${
        viewMode === "masonry" ? "break-inside-avoid mb-6" : ""
      }`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="relative">
        <Link href={`/gallery/${image.id}`}>
          <img
            src={image.image || "/placeholder.svg"}
            alt={image.title}
            className={`w-full object-cover group-hover:scale-105 transition-transform duration-300 ${
              viewMode === "grid" ? "h-64" : ""
            }`}
            style={viewMode === "masonry" ? { height: `${image.height}px` } : {}}
          />
        </Link>

        {/* NFT Badge */}
        {image.isNFT && <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">NFT</Badge>}

        {/* Hover Actions */}
        <div
          className={`absolute inset-0 bg-black/50 flex items-center justify-center space-x-2 transition-opacity duration-300 ${
            showActions ? "opacity-100" : "opacity-0"
          }`}
        >
          <Button variant="secondary" size="sm" onClick={handleLike}>
            <Heart className={`w-4 h-4 ${isLiked ? "fill-current text-red-500" : ""}`} />
          </Button>
          <Button variant="secondary" size="sm" onClick={handleShare}>
            <Share className="w-4 h-4" />
          </Button>
          <Button variant="secondary" size="sm" onClick={handleDownload}>
            <Download className="w-4 h-4" />
          </Button>
          <Link href={`/gallery/${image.id}`}>
            <Button variant="secondary" size="sm">
              <ExternalLink className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Stats overlay */}
        <div className="absolute bottom-3 right-3 flex items-center space-x-3">
          <div className="flex items-center space-x-1 bg-black/50 rounded-full px-2 py-1">
            <Heart className="w-3 h-3 text-white" />
            <span className="text-xs text-white">{image.likes + (isLiked ? 1 : 0)}</span>
          </div>
          <div className="flex items-center space-x-1 bg-black/50 rounded-full px-2 py-1">
            <Eye className="w-3 h-3 text-white" />
            <span className="text-xs text-white">{image.views}</span>
          </div>
        </div>
      </div>

      <CardContent className="p-4">
        <Link href={`/gallery/${image.id}`}>
          <h3 className="font-semibold text-foreground mb-2 hover:text-primary transition-colors line-clamp-2">
            {image.title}
          </h3>
        </Link>

        <div className="flex items-center space-x-2 mb-3">
          <Avatar className="w-6 h-6">
            <AvatarImage src={image.creatorAvatar || "/placeholder.svg"} />
            <AvatarFallback>{image.creator[0]}</AvatarFallback>
          </Avatar>
          <span className="text-sm text-muted-foreground">{image.creator}</span>
        </div>

        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{image.prompt}</p>

        <div className="flex items-center justify-between mb-3">
          <Badge variant="outline" className="text-xs">
            {image.modelName}
          </Badge>
          <span className="text-xs text-muted-foreground">{new Date(image.createdAt).toLocaleDateString()}</span>
        </div>

        <div className="flex flex-wrap gap-1 mb-3">
          {image.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              #{tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <button onClick={handleLike} className="flex items-center space-x-1 hover:text-red-500 transition-colors">
              <Heart className={`w-4 h-4 ${isLiked ? "fill-current text-red-500" : ""}`} />
              <span>{image.likes + (isLiked ? 1 : 0)}</span>
            </button>
            <Link
              href={`/gallery/${image.id}#comments`}
              className="flex items-center space-x-1 hover:text-primary transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{image.comments}</span>
            </Link>
          </div>

          {image.isNFT && image.owner && (
            <Badge variant="outline" className="text-xs">
              Owner: {image.owner.slice(0, 6)}...{image.owner.slice(-4)}
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
