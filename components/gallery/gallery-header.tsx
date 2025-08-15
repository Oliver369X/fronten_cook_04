import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ImageIcon, TrendingUp, Users, Upload } from "lucide-react"

export function GalleryHeader() {
  const stats = [
    { label: "Artworks", value: "12,847", icon: ImageIcon },
    { label: "Artists", value: "3,234", icon: Users },
    { label: "Trending Today", value: "156", icon: TrendingUp },
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-card/50 to-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="bg-secondary/20 text-secondary border-secondary/30 mb-4">Community Gallery</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Explore AI Art</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Discover amazing artwork created by our community using AI models. Get inspired and share your own
            creations.
          </p>

          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" size="lg">
            <Upload className="w-4 h-4 mr-2" />
            Share Your Art
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <stat.icon className="w-6 h-6 text-secondary" />
              </div>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
