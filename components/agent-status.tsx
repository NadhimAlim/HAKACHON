import { Bot, AlertCircle, Clock } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const agents = [
  {
    name: "Trend Explorer",
    status: "active",
    activity: "Scanning trends",
    progress: 85,
    description: "Finding viral content patterns",
  },
  {
    name: "Showrunner",
    status: "active",
    activity: "Planning concepts",
    progress: 60,
    description: "Coordinating content ideas",
  },
  {
    name: "Visual Creator",
    status: "active",
    activity: "Generating images",
    progress: 92,
    description: "Creating realistic visuals",
  },
  {
    name: "Script Writer",
    status: "idle",
    activity: "Standby",
    progress: 0,
    description: "Ready for content writing",
  },
]

function getStatusIcon(status: string) {
  switch (status) {
    case "active":
      return <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse-soft" />
    case "idle":
      return <Clock className="w-4 h-4 text-muted-foreground" />
    default:
      return <AlertCircle className="w-4 h-4 text-yellow-500" />
  }
}

export function AgentStatus() {
  const activeAgents = agents.filter((a) => a.status === "active").length

  return (
    <Card className="bg-card border-border p-4 space-y-3">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-primary" />
          <h2 className="font-semibold text-foreground">AI Swarm Status</h2>
        </div>
        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
          {activeAgents}/{agents.length} Active
        </Badge>
      </div>

      <div className="space-y-2">
        {agents.map((agent, i) => (
          <div key={i} className="p-3 rounded-lg bg-muted/50 space-y-2">
            <div className="flex items-center gap-2 mb-2">
              {getStatusIcon(agent.status)}
              <div className="flex-1">
                <p className="font-medium text-sm text-foreground">{agent.name}</p>
                <p className="text-xs text-muted-foreground">{agent.description}</p>
              </div>
            </div>

            {agent.status === "active" && (
              <>
                <p className="text-xs text-primary font-medium">{agent.activity}</p>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                    style={{ width: `${agent.progress}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground text-right">{agent.progress}%</p>
              </>
            )}
          </div>
        ))}
      </div>
    </Card>
  )
}
