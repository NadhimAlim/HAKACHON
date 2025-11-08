import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { ContentFeed } from "@/components/content-feed"
import { AgentStatus } from "@/components/agent-status"
import { TrendingBar } from "@/components/trending-bar"

export default function Home() {
  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Main Grid */}
        <div className="flex-1 overflow-hidden flex gap-4 p-4">
          {/* Left: Content Feed */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <ContentFeed />
          </div>

          {/* Right: Sidebar Panel */}
          <div className="w-80 flex flex-col gap-4 overflow-auto">
            <TrendingBar />
            <AgentStatus />
          </div>
        </div>
      </div>
    </div>
  )
}
