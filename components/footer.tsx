import Link from "next/link"
import { Zap, Twitter, Github, DiscIcon as Discord } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">AIrtist</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              The decentralized platform for AI creators to fine-tune, mint, and trade personalized AI models as NFTs.
            </p>
          </div>

          {/* Platform Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Platform</h3>
            <div className="space-y-2">
              <Link
                href="/create"
                className="block text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Create Models
              </Link>
              <Link
                href="/playground"
                className="block text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Playground
              </Link>
              <Link
                href="/marketplace"
                className="block text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Marketplace
              </Link>
              <Link
                href="/gallery"
                className="block text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Gallery
              </Link>
            </div>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Resources</h3>
            <div className="space-y-2">
              <Link
                href="/docs"
                className="block text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Documentation
              </Link>
              <Link
                href="/tutorials"
                className="block text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Tutorials
              </Link>
              <Link
                href="/support"
                className="block text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Support
              </Link>
              <Link href="/api" className="block text-muted-foreground hover:text-foreground transition-colors text-sm">
                API
              </Link>
            </div>
          </div>

          {/* Community */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Community</h3>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Discord className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Github className="w-5 h-5" />
              </Link>
            </div>
            <div className="space-y-2">
              <Link
                href="/privacy"
                className="block text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="block text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © 2024 AIrtist. All rights reserved. Built on the blockchain for creators.
          </p>
        </div>
      </div>
    </footer>
  )
}
