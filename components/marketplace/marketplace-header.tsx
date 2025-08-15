import { Badge } from "@/components/ui/badge"
import { TrendingUp, Users, Zap } from "lucide-react"

export function MarketplaceHeader() {
  const stats = [
    { label: "AI Models", value: "2,847", icon: Zap },
    { label: "Active Creators", value: "1,234", icon: Users },
    { label: "Total Volume", value: "847 ETH", icon: TrendingUp },
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-card/50 to-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="bg-primary/20 text-primary border-primary/30 mb-4">NFT Marketplace</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Discover AI Models</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse, purchase, and use personalized AI models created by our community of talented creators
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <stat.icon className="w-6 h-6 text-primary" />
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
