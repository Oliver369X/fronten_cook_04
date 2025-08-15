"use client"

import { Brain, Upload, Palette, Coins } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { translations } from "@/lib/translations"

export function HowItWorks() {
  const { language } = useLanguage()
  const t = translations[language]

  const steps = [
    {
      icon: Brain,
      title: t.howItWorks.steps.step1.title,
      description: t.howItWorks.steps.step1.description,
    },
    {
      icon: Upload,
      title: t.howItWorks.steps.step2.title,
      description: t.howItWorks.steps.step2.description,
    },
    {
      icon: Palette,
      title: t.howItWorks.steps.step3.title,
      description: t.howItWorks.steps.step3.description,
    },
    {
      icon: Coins,
      title: t.howItWorks.steps.step4.title,
      description: t.howItWorks.steps.step4.description,
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 gradient-text">
            {t.howItWorks.title}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto slide-up-animation">
            {t.howItWorks.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group stagger-animation">
              <div className="bg-card border border-border rounded-xl p-6 md:p-8 h-full transition-all duration-300 hover:shadow-lg hover:border-primary/20 hover-lift">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4 md:mb-6 group-hover:bg-primary/20 transition-colors float-animation pulse-glow">
                    <step.icon className="w-8 h-8 md:w-10 md:h-10 text-primary" />
                  </div>
                  <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold pulse-glow">
                    {index + 1}
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4 group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary to-secondary transform -translate-y-1/2 gradient-shift" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
