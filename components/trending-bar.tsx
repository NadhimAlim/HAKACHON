import { Flame } from "lucide-react"
import { Card } from "@/components/ui/card"

const trends = [
  { hashtag: "#AIArt", volume: "2.5K posts", growth: "+45%", rank: 1 },
  { hashtag: "#TechMemes", volume: "1.8K posts", growth: "+32%", rank: 2 },
  { hashtag: "#FutureStories", volume: "1.2K posts", growth: "+28%", rank: 3 },
  { hashtag: "#CreativeAI", volume: "980 posts", growth: "+19%", rank: 4 },
  { hashtag: "#ViralContent", volume: "756 posts", growth: "+15%", rank: 5 },
]

export function TrendingBar() {
  return (
    <Card className="bg-card border-border p-4 space-y-3">
      <div className="flex items-center gap-2 mb-4">
        <Flame className="w-5 h-5 text-orange-500" />
        <h2 className="font-semibold text-foreground">Trending Topics</h2>
      </div>

      <div className="space-y-2">
        {trends.map((trend, i) => (
          <div key={i} className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer group">
            <div className="flex items-start justify-between gap-2 mb-1">
              <div>
                <p className="font-medium text-sm text-foreground group-hover:text-primary transition-colors">
                  {trend.hashtag}
                </p>
                <p className="text-xs text-muted-foreground">{trend.volume}</p>
              </div>
              <span className="text-xs font-bold text-green-500">↑ {trend.growth}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
