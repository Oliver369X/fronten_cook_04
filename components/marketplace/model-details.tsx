"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MarketplaceTransaction } from "@/components/web3/marketplace-transaction"
import { Star, Eye, Heart, Share, TrendingUp, ExternalLink, Calendar } from "lucide-react"

interface ModelDetailsProps {
  modelId: string
}

export function ModelDetails({ modelId }: ModelDetailsProps) {
  const [isLiked, setIsLiked] = useState(false)

  // Mock data - in real app this would be fetched based on modelId
  const model = {
    id: modelId,
    name: "Cyberpunk Portrait AI",
    creator: "DigitalArtist",
    creatorAddress: "0x742d35Cc6634C0532925a3b8D0C9964E5Bda20ff",
    creatorAvatar: "/placeholder.svg?height=40&width=40",
    image: "/cyberpunk-portrait.png",
    price: "0.05",
    rating: 4.9,
    uses: 1247,
    likes: 234,
    category: "Portrait",
    tags: ["cyberpunk", "portrait", "neon", "futuristic"],
    description:
      "Create stunning cyberpunk-style portraits with neon lighting and futuristic aesthetics. This model has been fine-tuned on a curated dataset of cyberpunk art and photography to produce high-quality, consistent results.",
    longDescription:
      "This AI model specializes in generating cyberpunk-style portraits with distinctive neon lighting, futuristic elements, and urban aesthetics. Trained on over 10,000 carefully curated images, it excels at creating characters with glowing eyes, neon hair highlights, and atmospheric lighting effects typical of the cyberpunk genre.",
    createdAt: "2024-01-15",
    trending: true,
    features: [
      "High-resolution output (1024x1024)",
      "Consistent character generation",
      "Neon lighting effects",
      "Futuristic accessories",
      "Urban backgrounds",
    ],
    exampleImages: [
      "/placeholder-5bxew.png",
      "/placeholder-ga2it.png",
      "/placeholder-9styu.png",
      "/placeholder-6kuy0.png",
      "/placeholder-pm44l.png",
      "/placeholder-golk7.png",
    ],
    stats: {
      totalGenerations: 1247,
      avgRating: 4.9,
      totalReviews: 89,
      creatorModels: 12,
    },
  }

  const handleUseModel = () => {
    // Navigate to playground with this model selected
    window.location.href = `/playground?model=${model.id}`
  }

  const handlePurchaseComplete = () => {
    // Refresh model data or navigate to playground
    console.log("Purchase completed for model:", model.id)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Hero Image */}
          <Card className="bg-card border-border overflow-hidden">
            <div className="relative">
              <img src={model.image || "/placeholder.svg"} alt={model.name} className="w-full h-96 object-cover" />
              {model.trending && (
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  Trending
                </Badge>
              )}
            </div>
          </Card>

          {/* Model Info */}
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl text-foreground mb-2">{model.name}</CardTitle>
                  <div className="flex items-center space-x-4 text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <Avatar className="w-6 h-6">
                        <AvatarImage src={model.creatorAvatar || "/placeholder.svg"} />
                        <AvatarFallback>{model.creator[0]}</AvatarFallback>
                      </Avatar>
                      <span>by {model.creator}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(model.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsLiked(!isLiked)}
                    className={isLiked ? "text-red-500 border-red-500" : ""}
                  >
                    <Heart className={`w-4 h-4 mr-1 ${isLiked ? "fill-current" : ""}`} />
                    {model.likes + (isLiked ? 1 : 0)}
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share className="w-4 h-4 mr-1" />
                    Share
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="font-semibold">{model.rating}</span>
                  <span className="text-muted-foreground">({model.stats.totalReviews} reviews)</span>
                </div>
                <div className="flex items-center space-x-1 text-muted-foreground">
                  <Eye className="w-4 h-4" />
                  <span>{model.uses} uses</span>
                </div>
                <Badge className="bg-secondary/20 text-secondary">{model.category}</Badge>
              </div>

              <p className="text-muted-foreground mb-4">{model.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {model.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    #{tag}
                  </Badge>
                ))}
              </div>

              <Tabs defaultValue="description" className="w-full">
                <TabsList>
                  <TabsTrigger value="description">Description</TabsTrigger>
                  <TabsTrigger value="examples">Examples</TabsTrigger>
                  <TabsTrigger value="reviews">Reviews</TabsTrigger>
                </TabsList>

                <TabsContent value="description" className="mt-4">
                  <div className="space-y-4">
                    <p className="text-foreground">{model.longDescription}</p>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Features:</h4>
                      <ul className="space-y-1">
                        {model.features.map((feature, index) => (
                          <li key={index} className="flex items-center text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="examples" className="mt-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {model.exampleImages.map((image, index) => (
                      <div key={index} className="aspect-square bg-muted rounded-lg overflow-hidden">
                        <img
                          src={image || "/placeholder.svg"}
                          alt={`Example ${index + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="reviews" className="mt-4">
                  <div className="space-y-4">
                    <div className="text-center py-8">
                      <Star className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Reviews feature coming soon</p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="space-y-6 sticky top-24">
            <MarketplaceTransaction
              modelId={model.id}
              modelName={model.name}
              price={model.price}
              creatorAddress={model.creatorAddress}
              onPurchaseComplete={handlePurchaseComplete}
            />

            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <Button onClick={handleUseModel} variant="outline" className="w-full bg-transparent" size="lg">
                  Try in Playground
                </Button>
              </CardContent>
            </Card>

            {/* Model Stats */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Model Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Generations:</span>
                  <span className="text-foreground">{model.stats.totalGenerations}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Average Rating:</span>
                  <span className="text-foreground">{model.stats.avgRating}/5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Creator Models:</span>
                  <span className="text-foreground">{model.stats.creatorModels}</span>
                </div>
              </CardContent>
            </Card>

            {/* Creator Info */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Creator</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage src={model.creatorAvatar || "/placeholder.svg"} />
                    <AvatarFallback>{model.creator[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{model.creator}</p>
                    <p className="text-sm text-muted-foreground">{model.stats.creatorModels} models</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
