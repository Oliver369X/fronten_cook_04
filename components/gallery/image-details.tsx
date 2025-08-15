"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Heart, MessageCircle, Share, Download, ExternalLink, Calendar, Eye, Zap } from "lucide-react"

interface ImageDetailsProps {
  imageId: string
}

export function ImageDetails({ imageId }: ImageDetailsProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [newComment, setNewComment] = useState("")
  const [comments, setComments] = useState([
    {
      id: "1",
      user: "ArtLover",
      avatar: "/placeholder.svg?height=32&width=32",
      comment: "This is absolutely stunning! The lighting effects are incredible.",
      timestamp: "2024-01-15T12:30:00Z",
      likes: 5,
    },
    {
      id: "2",
      user: "CyberFan",
      avatar: "/placeholder.svg?height=32&width=32",
      comment: "Love the cyberpunk aesthetic. What prompt did you use for the neon effects?",
      timestamp: "2024-01-15T14:45:00Z",
      likes: 3,
    },
  ])

  // Mock data - in real app this would be fetched based on imageId
  const image = {
    id: imageId,
    title: "Neon Cyberpunk Warrior",
    creator: "DigitalArtist",
    creatorAvatar: "/placeholder.svg?height=40&width=40",
    image: "/cyberpunk-portrait.png",
    prompt:
      "A cyberpunk warrior with neon blue hair and glowing eyes standing in a futuristic city at night, neon lights reflecting off wet streets, dramatic lighting, high detail, 4k resolution",
    negativePrompt: "blurry, low quality, distorted, bad anatomy",
    model: "cyberpunk-portrait",
    modelName: "Cyberpunk Portrait AI",
    likes: 234,
    comments: comments.length,
    views: 1247,
    createdAt: "2024-01-15T10:30:00Z",
    tags: ["cyberpunk", "warrior", "neon", "futuristic", "city"],
    isNFT: true,
    owner: "0x1234...5678",
    parameters: {
      steps: 50,
      guidance: 7.5,
      seed: 123456,
      width: 512,
      height: 768,
    },
  }

  const handleLike = () => {
    setIsLiked(!isLiked)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: image.title,
        text: `Check out this amazing AI artwork: ${image.title}`,
        url: window.location.href,
      })
    }
  }

  const handleDownload = () => {
    const link = document.createElement("a")
    link.href = image.image
    link.download = `${image.title.replace(/\s+/g, "-").toLowerCase()}.png`
    link.click()
  }

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: Date.now().toString(),
        user: "CurrentUser",
        avatar: "/placeholder.svg?height=32&width=32",
        comment: newComment,
        timestamp: new Date().toISOString(),
        likes: 0,
      }
      setComments([...comments, comment])
      setNewComment("")
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Image */}
        <div className="lg:col-span-2">
          <Card className="bg-card border-border overflow-hidden">
            <div className="relative">
              <img src={image.image || "/placeholder.svg"} alt={image.title} className="w-full h-auto" />
              {image.isNFT && (
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">NFT Minted</Badge>
              )}
            </div>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-foreground mb-2">{image.title}</h1>
                  <div className="flex items-center space-x-4 text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <Avatar className="w-6 h-6">
                        <AvatarImage src={image.creatorAvatar || "/placeholder.svg"} />
                        <AvatarFallback>{image.creator[0]}</AvatarFallback>
                      </Avatar>
                      <span>by {image.creator}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(image.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLike}
                    className={isLiked ? "text-red-500 border-red-500" : ""}
                  >
                    <Heart className={`w-4 h-4 mr-1 ${isLiked ? "fill-current" : ""}`} />
                    {image.likes + (isLiked ? 1 : 0)}
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleShare}>
                    <Share className="w-4 h-4 mr-1" />
                    Share
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleDownload}>
                    <Download className="w-4 h-4 mr-1" />
                    Download
                  </Button>
                </div>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-1 text-muted-foreground">
                  <Eye className="w-4 h-4" />
                  <span>{image.views} views</span>
                </div>
                <div className="flex items-center space-x-1 text-muted-foreground">
                  <MessageCircle className="w-4 h-4" />
                  <span>{comments.length} comments</span>
                </div>
                <Badge className="bg-secondary/20 text-secondary">{image.modelName}</Badge>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {image.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    #{tag}
                  </Badge>
                ))}
              </div>

              <Separator className="my-6" />

              {/* Comments Section */}
              <div id="comments">
                <h3 className="text-lg font-semibold text-foreground mb-4">Comments ({comments.length})</h3>

                {/* Add Comment */}
                <div className="mb-6">
                  <Textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    className="mb-3"
                    rows={3}
                  />
                  <Button onClick={handleAddComment} disabled={!newComment.trim()}>
                    Post Comment
                  </Button>
                </div>

                {/* Comments List */}
                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div key={comment.id} className="flex space-x-3">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={comment.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{comment.user[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium text-foreground">{comment.user}</span>
                          <span className="text-sm text-muted-foreground">
                            {new Date(comment.timestamp).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-muted-foreground mb-2">{comment.comment}</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-auto p-0 text-muted-foreground hover:text-red-500"
                        >
                          <Heart className="w-3 h-3 mr-1" />
                          {comment.likes}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="space-y-6">
            {/* Generation Details */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Generation Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-foreground mb-2">Prompt</h4>
                  <p className="text-sm text-muted-foreground bg-muted/30 rounded p-3">{image.prompt}</p>
                </div>

                {image.negativePrompt && (
                  <div>
                    <h4 className="font-medium text-foreground mb-2">Negative Prompt</h4>
                    <p className="text-sm text-muted-foreground bg-muted/30 rounded p-3">{image.negativePrompt}</p>
                  </div>
                )}

                <Separator />

                <div>
                  <h4 className="font-medium text-foreground mb-2">Parameters</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Model:</span>
                      <span className="text-foreground">{image.modelName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Steps:</span>
                      <span className="text-foreground">{image.parameters.steps}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Guidance:</span>
                      <span className="text-foreground">{image.parameters.guidance}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Seed:</span>
                      <span className="text-foreground">{image.parameters.seed}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Size:</span>
                      <span className="text-foreground">
                        {image.parameters.width}×{image.parameters.height}
                      </span>
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                  <Zap className="w-4 h-4 mr-2" />
                  Use This Model
                </Button>
              </CardContent>
            </Card>

            {/* NFT Info */}
            {image.isNFT && (
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg">NFT Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Owner:</span>
                      <span className="text-foreground font-mono">{image.owner}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Blockchain:</span>
                      <span className="text-foreground">Ethereum</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Token ID:</span>
                      <span className="text-foreground">#1234</span>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full bg-transparent">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View on OpenSea
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
