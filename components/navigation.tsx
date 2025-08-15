"use client"

import Link from "next/link"
import { useState } from "react"
import { WalletConnect } from "@/components/web3/wallet-connect"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/contexts/language-context"
import { Menu, X, Zap, Palette, Store, ImageIcon, User } from "lucide-react"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { t } = useLanguage()

  return (
    <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo - responsive sizing */}
          <Link href="/" className="flex items-center space-x-2 flex-shrink-0">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg sm:text-xl">AIrtist</span>
          </Link>

          {/* Desktop Navigation - responsive spacing */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <Link
              href="/create"
              className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Palette className="w-4 h-4" />
              <span>{t("nav.create")}</span>
            </Link>
            <Link
              href="/playground"
              className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Zap className="w-4 h-4" />
              <span>{t("nav.playground")}</span>
            </Link>
            <Link
              href="/marketplace"
              className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Store className="w-4 h-4" />
              <span>{t("nav.marketplace")}</span>
            </Link>
            <Link
              href="/gallery"
              className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ImageIcon className="w-4 h-4" />
              <span>{t("nav.gallery")}</span>
            </Link>
            <Link
              href="/dashboard"
              className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <User className="w-4 h-4" />
              <span>{t("nav.dashboard")}</span>
            </Link>
          </div>

          {/* Desktop Actions - responsive layout */}
          <div className="hidden md:flex items-center space-x-2 lg:space-x-4">
            <ThemeToggle />
            <LanguageToggle />
            <WalletConnect />
          </div>

          {/* Mobile Actions - theme toggle + language toggle + menu button */}
          <div className="flex md:hidden items-center space-x-2">
            <ThemeToggle />
            <LanguageToggle />
            <button
              className="p-2 hover:bg-accent/50 rounded-md transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu - enhanced responsive design */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col space-y-1">
              <Link
                href="/create"
                className="flex items-center space-x-3 text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors py-3 px-2 rounded-md"
                onClick={() => setIsMenuOpen(false)}
              >
                <Palette className="w-4 h-4" />
                <span className="text-sm font-medium">{t("nav.create")}</span>
              </Link>
              <Link
                href="/playground"
                className="flex items-center space-x-3 text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors py-3 px-2 rounded-md"
                onClick={() => setIsMenuOpen(false)}
              >
                <Zap className="w-4 h-4" />
                <span className="text-sm font-medium">{t("nav.playground")}</span>
              </Link>
              <Link
                href="/marketplace"
                className="flex items-center space-x-3 text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors py-3 px-2 rounded-md"
                onClick={() => setIsMenuOpen(false)}
              >
                <Store className="w-4 h-4" />
                <span className="text-sm font-medium">{t("nav.marketplace")}</span>
              </Link>
              <Link
                href="/gallery"
                className="flex items-center space-x-3 text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors py-3 px-2 rounded-md"
                onClick={() => setIsMenuOpen(false)}
              >
                <ImageIcon className="w-4 h-4" />
                <span className="text-sm font-medium">{t("nav.gallery")}</span>
              </Link>
              <Link
                href="/dashboard"
                className="flex items-center space-x-3 text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors py-3 px-2 rounded-md"
                onClick={() => setIsMenuOpen(false)}
              >
                <User className="w-4 h-4" />
                <span className="text-sm font-medium">{t("nav.dashboard")}</span>
              </Link>
              <div className="pt-4 mt-4 border-t border-border">
                <WalletConnect />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
