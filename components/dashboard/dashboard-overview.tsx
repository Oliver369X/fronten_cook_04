import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DollarSign, Zap, TrendingUp, Eye, Plus, ExternalLink } from "lucide-react"

export function DashboardOverview() {
  const stats = [
    {
      title: "Total Earnings",
      value: "$2,847.50",
      change: "+12.5%",
      icon: DollarSign,
      description: "This month",
    },
    {
      title: "Models Created",
      value: "8",
      change: "+2",
      icon: Zap,
      description: "Active models",
    },
    {
      title: "Total Generations",
      value: "15,234",
      change: "+1,847",
      icon: TrendingUp,
      description: "All time",
    },
    {
      title: "Profile Views",
      value: "3,421",
      change: "+234",
      icon: Eye,
      description: "This week",
    },
  ]

  const recentActivity = [
    {
      type: "sale",
      model: "Cyberpunk Portrait",
      amount: "$45.00",
      time: "2 hours ago",
      status: "completed",
    },
    {
      type: "generation",
      model: "Fantasy Landscape",
      amount: "127 uses",
      time: "4 hours ago",
      status: "active",
    },
    {
      type: "mint",
      model: "Abstract Art",
      amount: "New NFT",
      time: "1 day ago",
      status: "minted",
    },
    {
      type: "sale",
      model: "Anime Character",
      amount: "$32.50",
      time: "2 days ago",
      status: "completed",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <span className="text-green-500">{stat.change}</span>
                <span>{stat.description}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Get started with common tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <Plus className="mr-2 h-4 w-4" />
              Create New Model
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <TrendingUp className="mr-2 h-4 w-4" />
              View Analytics
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <ExternalLink className="mr-2 h-4 w-4" />
              Visit Marketplace
            </Button>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest model activity and earnings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">{activity.model}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={
                        activity.status === "completed"
                          ? "default"
                          : activity.status === "active"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {activity.status}
                    </Badge>
                    <span className="text-sm font-medium">{activity.amount}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
