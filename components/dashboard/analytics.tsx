import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, DollarSign, Users, Zap, Eye } from "lucide-react"

export function Analytics() {
  const metrics = [
    {
      title: "Revenue",
      value: "$2,847.50",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      period: "vs last month",
    },
    {
      title: "Model Usage",
      value: "15,234",
      change: "+8.2%",
      trend: "up",
      icon: Zap,
      period: "total generations",
    },
    {
      title: "Active Users",
      value: "1,247",
      change: "-2.1%",
      trend: "down",
      icon: Users,
      period: "unique users",
    },
    {
      title: "Profile Views",
      value: "3,421",
      change: "+15.3%",
      trend: "up",
      icon: Eye,
      period: "this month",
    },
  ]

  const topModels = [
    {
      name: "Cyberpunk Portrait",
      revenue: "$847.50",
      uses: 3421,
      growth: "+23%",
    },
    {
      name: "Anime Character",
      revenue: "$634.75",
      uses: 2847,
      growth: "+18%",
    },
    {
      name: "Fantasy Landscape",
      revenue: "$523.25",
      uses: 2156,
      growth: "+12%",
    },
    {
      name: "Abstract Art",
      revenue: "$342.00",
      uses: 1678,
      growth: "+8%",
    },
  ]

  const revenueData = [
    { month: "Jan", revenue: 1200 },
    { month: "Feb", revenue: 1800 },
    { month: "Mar", revenue: 2400 },
    { month: "Apr", revenue: 2100 },
    { month: "May", revenue: 2847 },
  ]

  return (
    <div className="space-y-6">
      {/* Time Period Selector */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Analytics Overview</h2>
          <p className="text-muted-foreground">Track your model performance and earnings</p>
        </div>
        <Select defaultValue="30d">
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
            <SelectItem value="1y">Last year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <metric.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="flex items-center space-x-2 text-xs">
                <div
                  className={`flex items-center space-x-1 ${metric.trend === "up" ? "text-green-500" : "text-red-500"}`}
                >
                  {metric.trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  <span>{metric.change}</span>
                </div>
                <span className="text-muted-foreground">{metric.period}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Revenue Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>Monthly revenue over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-center justify-center border-2 border-dashed border-muted-foreground/25 rounded-lg">
              <div className="text-center space-y-2">
                <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto" />
                <p className="text-sm text-muted-foreground">Revenue chart visualization</p>
                <p className="text-xs text-muted-foreground">Integration with charting library needed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Performing Models */}
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Models</CardTitle>
            <CardDescription>Your best earning models this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topModels.map((model, index) => (
                <div key={model.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-primary-foreground text-sm font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{model.name}</p>
                      <p className="text-xs text-muted-foreground">{model.uses.toLocaleString()} uses</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{model.revenue}</p>
                    <Badge variant="secondary" className="text-xs">
                      {model.growth}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Usage Analytics */}
      <Card>
        <CardHeader>
          <CardTitle>Usage Analytics</CardTitle>
          <CardDescription>Detailed breakdown of model usage patterns</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <p className="text-sm font-medium">Peak Usage Hours</p>
              <p className="text-2xl font-bold">2-6 PM</p>
              <p className="text-xs text-muted-foreground">UTC timezone</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Average Session</p>
              <p className="text-2xl font-bold">12.5 min</p>
              <p className="text-xs text-muted-foreground">per user</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Return Rate</p>
              <p className="text-2xl font-bold">68%</p>
              <p className="text-xs text-muted-foreground">weekly return</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
