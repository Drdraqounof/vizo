import Link from "next/link"
import { Home, TrendingUp, MessageSquare, Play } from "lucide-react"

export default function Sidebar() {
  return (
    <aside className="hidden md:block w-64 border-r border-border sticky top-16 h-[calc(100vh-4rem)]">
      <div className="p-4 space-y-2">
        <Link href="/feed" className="w-full flex items-center justify-start gap-3 bg-secondary text-foreground hover:bg-secondary/80 rounded px-3 py-2" aria-label="Home">
          <Home className="w-5 h-5" />
          <span>Home</span>
        </Link>
        <Link href="/trending" className="w-full flex items-center justify-start gap-3 hover:bg-secondary rounded px-3 py-2" aria-label="Trending">
          <TrendingUp className="w-5 h-5" />
          <span>Trending</span>
        </Link>
        <Link href="/chat" className="w-full flex items-center justify-start gap-3 hover:bg-secondary rounded px-3 py-2" aria-label="Chats">
          <MessageSquare className="w-5 h-5" />
          <span>Chats</span>
        </Link>
        <Link href="/channel" className="w-full flex items-center justify-start gap-3 hover:bg-secondary rounded px-3 py-2" aria-label="Channels">
          <Play className="w-5 h-5" />
          <span>Channels</span>
        </Link>
      </div>
    </aside>
  )
}
