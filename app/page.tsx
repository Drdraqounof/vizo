import Link from "next/link"
import { Video, Sparkles, Users, TrendingUp } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Video className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">menzi.</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#discover" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Discover
            </Link>
            <Link href="#community" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Community
            </Link>
          </nav>
          <Link href="/login" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent px-4 py-2 rounded-md border transition-colors">
            Sign In
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm text-muted-foreground">Discover trending videos</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            Your{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Video Feed
            </span>{" "}
            Reimagined
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Experience a curated collection of trending videos from across the web. Join Menzi and discover content that
            matters to you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/login" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-md transition-colors">
              Get Started
            </Link>
            <Link href="#features" className="border border-border hover:bg-secondary bg-transparent px-8 py-3 rounded-md transition-colors">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need</h2>
            <p className="text-muted-foreground text-lg">Powerful features for a seamless video experience</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Video className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Curated Content</h3>
              <p className="text-muted-foreground leading-relaxed">
                Discover hand-picked videos from trending topics across the internet, personalized for your interests.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-8 hover:border-accent/50 transition-colors">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">Trending Now</h3>
              <p className="text-muted-foreground leading-relaxed">
                Stay updated with what's viral and trending in real-time with our dynamic feed algorithm.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Community Driven</h3>
              <p className="text-muted-foreground leading-relaxed">
                Join a vibrant community of content enthusiasts who share and discover amazing videos together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-border rounded-2xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to dive in?</h2>
          <p className="text-muted-foreground text-lg mb-8">
            Join thousands of users discovering amazing content every day
          </p>
          <Link href="/login" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-md transition-colors">
            Start Watching Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                <Video className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-bold">menzi.</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2026 Menzi. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
