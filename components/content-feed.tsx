import { Heart, MessageCircle, Share2, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const contentItems = [
  {
    id: 1,
    type: "image",
    title: "Trending Meme #1",
    description: "AI-generated meme based on latest internet trends",
    image: "/trending-meme-design.jpg",
    trend: "#TechMemes",
    engagement: 2400,
    timestamp: "2 hours ago",
  },
  {
    id: 2,
    type: "video",
    title: "AI Short Film Episode 1",
    description: "2x60 second coherent story about future technology",
    image: "/cinematic-sci-fi-video-thumbnail.jpg",
    trend: "#SciFiStories",
    engagement: 1800,
    timestamp: "4 hours ago",
  },
  {
    id: 3,
    type: "image",
    title: "Realistic Portrait",
    description: "AI-generated realistic human portrait with personalized style",
    image: "/realistic-ai-generated-portrait.jpg",
    trend: "#AIArt",
    engagement: 3200,
    timestamp: "6 hours ago",
  },
]

export function ContentFeed() {
  return (
    <div className="flex-1 overflow-y-auto space-y-4 pr-2">
      {contentItems.map((item) => (
        <Card
          key={item.id}
          className="bg-card border-border overflow-hidden hover:border-primary/50 transition-all duration-300"
        >
          <div className="aspect-video bg-muted relative overflow-hidden group">
            <img
              src={item.image || "/placeholder.svg"}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <div className="w-full">
                <div className="flex gap-2 mb-2">
                  <Button size="sm" variant="default" className="gap-2">
                    <Zap className="w-4 h-4" />
                    Regenerate
                  </Button>
                  <Button size="sm" variant="outline">
                    Edit
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-3">
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary whitespace-nowrap">
                  {item.trend}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{item.timestamp}</p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border">
              <div className="flex gap-4">
                <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group">
                  <Heart className="w-4 h-4 group-hover:fill-current" />
                  <span className="text-xs">{item.engagement.toLocaleString()}</span>
                </button>
                <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-xs">234</span>
                </button>
                <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                  <Share2 className="w-4 h-4" />
                  <span className="text-xs">156</span>
                </button>
              </div>
              <Button size="sm" variant="ghost">
                Publish
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
