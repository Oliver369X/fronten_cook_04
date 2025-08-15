import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Edit, Eye, TrendingUp, DollarSign, Search, Filter } from "lucide-react"
import Image from "next/image"

export function MyModels() {
  const models = [
    {
      id: 1,
      name: "Cyberpunk Portrait",
      description: "Futuristic character portraits with neon aesthetics",
      image: "/cyberpunk-portrait.png",
      status: "active",
      price: "$5.00",
      totalEarnings: "$847.50",
      totalUses: 3421,
      rating: 4.8,
      createdAt: "2024-01-15",
    },
    {
      id: 2,
      name: "Fantasy Landscape",
      description: "Magical landscapes and mystical environments",
      image: "/magical-fantasy-landscape.png",
      status: "active",
      price: "$3.50",
      totalEarnings: "$623.25",
      totalUses: 2847,
      rating: 4.6,
      createdAt: "2024-01-10",
    },
    {
      id: 3,
      name: "Abstract Art",
      description: "Modern abstract compositions and patterns",
      image: "/abstract-modern-composition.png",
      status: "draft",
      price: "$4.00",
      totalEarnings: "$0.00",
      totalUses: 0,
      rating: 0,
      createdAt: "2024-01-20",
    },
    {
      id: 4,
      name: "Anime Character",
      description: "Anime-style character illustrations",
      image: "/anime-character.png",
      status: "active",
      price: "$6.00",
      totalEarnings: "$1,234.75",
      totalUses: 1876,
      rating: 4.9,
      createdAt: "2024-01-05",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input placeholder="Search your models..." className="pl-10" />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-full sm:w-[180px]">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Models</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="paused">Paused</SelectItem>
          </SelectContent>
        </Select>
        <Button>Create New Model</Button>
      </div>

      {/* Models Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {models.map((model) => (
          <Card key={model.id} className="overflow-hidden">
            <div className="aspect-video relative">
              <Image src={model.image || "/placeholder.svg"} alt={model.name} fill className="object-cover" />
              <div className="absolute top-4 right-4">
                <Badge
                  variant={model.status === "active" ? "default" : model.status === "draft" ? "secondary" : "outline"}
                >
                  {model.status}
                </Badge>
              </div>
            </div>

            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{model.name}</CardTitle>
                  <CardDescription className="mt-1">{model.description}</CardDescription>
                </div>
                <div className="flex items-center space-x-1">
                  <Button size="sm" variant="outline">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Price per use:</span>
                    <span className="font-medium">{model.price}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total uses:</span>
                    <span className="font-medium">{model.totalUses.toLocaleString()}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total earnings:</span>
                    <span className="font-medium text-green-600">{model.totalEarnings}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Rating:</span>
                    <span className="font-medium">{model.rating > 0 ? `${model.rating}/5` : "No ratings"}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Created {new Date(model.createdAt).toLocaleDateString()}</span>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-3 w-3" />
                      <span>+12% this week</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <DollarSign className="h-3 w-3" />
                      <span>+$45 today</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
