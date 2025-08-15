"use client"

import Link from "next/link"
import { ArrowRight, Sparkles, Palette, Coins } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
      <div className="absolute inset-0">
        <div className="particle" style={{ top: "20%", left: "10%" }}></div>
        <div className="particle" style={{ top: "60%", left: "80%" }}></div>
        <div className="particle" style={{ top: "40%", left: "60%" }}></div>
        <div className="particle" style={{ top: "80%", left: "20%" }}></div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 blur-3xl opacity-20 float-animation">
        <div className="w-72 h-72 bg-gradient-to-br from-primary to-secondary rounded-full pulse-glow" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center rounded-full border border-border/50 bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground mb-6 sm:mb-8 scale-in-animation">
            <Sparkles className="mr-2 h-3 w-3" />
            The Future of AI & NFTs
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-6 sm:mb-8">
            <span className="gradient-text block">{t("hero.title")}</span>
            <br />
            <span className="text-foreground typing-effect inline-block">{t("hero.subtitle")}</span>
          </h1>

          {/* Description - responsive text and spacing */}
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-10 lg:mb-12 leading-relaxed px-4 sm:px-0 slide-up-animation">
            {t("hero.description")}
          </p>

          {/* CTA Buttons - responsive layout */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 sm:mb-16 px-4 sm:px-0 slide-up-animation">
            <Button asChild size="lg" className="w-full sm:w-auto text-base px-8 py-3 h-auto hover-lift pulse-glow">
              <Link href="/create" className="flex items-center">
                {t("hero.startCreating")}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto text-base px-8 py-3 h-auto bg-transparent hover-lift"
            >
              <Link href="/marketplace">{t("hero.exploreModels")}</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center text-center p-4 sm:p-6 rounded-lg bg-card/50 border border-border/50 hover-lift stagger-animation">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 float-animation">
                <Palette className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-sm sm:text-base mb-2">{t("howItWorks.steps.step1.title")}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">{t("howItWorks.steps.step1.description")}</p>
            </div>

            <div className="flex flex-col items-center text-center p-4 sm:p-6 rounded-lg bg-card/50 border border-border/50 hover-lift stagger-animation">
              <div
                className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-3 sm:mb-4 float-animation"
                style={{ animationDelay: "2s" }}
              >
                <Sparkles className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold text-sm sm:text-base mb-2">{t("howItWorks.steps.step2.title")}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">{t("howItWorks.steps.step2.description")}</p>
            </div>

            <div className="flex flex-col items-center text-center p-4 sm:p-6 rounded-lg bg-card/50 border border-border/50 hover-lift stagger-animation">
              <div
                className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-3 sm:mb-4 float-animation"
                style={{ animationDelay: "4s" }}
              >
                <Coins className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold text-sm sm:text-base mb-2">{t("howItWorks.steps.step3.title")}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">{t("howItWorks.steps.step3.description")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
