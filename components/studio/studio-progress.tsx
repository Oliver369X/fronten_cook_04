"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Check, Circle } from "lucide-react"
import { cn } from "@/lib/utils"

interface Step {
  id: number
  title: string
}

interface StudioProgressProps {
  steps: Step[]
  currentStep: number
  onStepClick: (step: number) => void
}

export function StudioProgress({ steps, currentStep, onStepClick }: StudioProgressProps) {
  return (
    <Card className="bg-card border-border sticky top-24">
      <CardContent className="p-6">
        <h3 className="font-semibold text-foreground mb-6">Progress</h3>
        <div className="space-y-4">
          {steps.map((step, index) => {
            const isCompleted = step.id < currentStep
            const isCurrent = step.id === currentStep
            const isClickable = step.id <= currentStep

            return (
              <div key={step.id} className="relative">
                <button
                  onClick={() => isClickable && onStepClick(step.id)}
                  disabled={!isClickable}
                  className={cn(
                    "flex items-center space-x-3 w-full text-left p-3 rounded-lg transition-colors",
                    isClickable ? "hover:bg-muted/50 cursor-pointer" : "cursor-not-allowed",
                    isCurrent && "bg-primary/10 border border-primary/20",
                  )}
                >
                  <div
                    className={cn(
                      "flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors",
                      isCompleted && "bg-primary border-primary text-primary-foreground",
                      isCurrent && "border-primary text-primary",
                      !isCompleted && !isCurrent && "border-muted-foreground text-muted-foreground",
                    )}
                  >
                    {isCompleted ? <Check className="w-4 h-4" /> : <Circle className="w-4 h-4 fill-current" />}
                  </div>
                  <div>
                    <p
                      className={cn(
                        "font-medium",
                        isCurrent && "text-primary",
                        isCompleted && "text-foreground",
                        !isCompleted && !isCurrent && "text-muted-foreground",
                      )}
                    >
                      {step.title}
                    </p>
                    <p className="text-sm text-muted-foreground">Step {step.id}</p>
                  </div>
                </button>

                {/* Connection line */}
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "absolute left-7 top-14 w-0.5 h-4 transition-colors",
                      isCompleted ? "bg-primary" : "bg-border",
                    )}
                  />
                )}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
