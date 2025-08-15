"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ModelSelection } from "@/components/studio/model-selection"
import { DatasetUpload } from "@/components/studio/dataset-upload"
import { ModelConfiguration } from "@/components/studio/model-configuration"
import { ModelPreview } from "@/components/studio/model-preview"
import { StudioProgress } from "@/components/studio/studio-progress"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function CreatePage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [studioData, setStudioData] = useState({
    selectedModel: null,
    uploadedDataset: null,
    modelConfig: null,
    trainedModel: null,
  })

  const steps = [
    { id: 1, title: "Select Base Model", component: ModelSelection },
    { id: 2, title: "Upload Dataset", component: DatasetUpload },
    { id: 3, title: "Configure & Train", component: ModelConfiguration },
    { id: 4, title: "Test & Preview", component: ModelPreview },
  ]

  const CurrentStepComponent = steps[currentStep - 1].component

  const handleStepComplete = (stepData: any) => {
    setStudioData((prev) => ({ ...prev, ...stepData }))
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleStepBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-16">
        {/* Header */}
        <section className="py-12 bg-card/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">AI Fine-Tuning Studio</h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Create your personalized AI model in four simple steps
              </p>
            </div>
          </div>
        </section>

        {/* Studio Interface */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Progress Sidebar */}
              <div className="lg:col-span-1">
                <StudioProgress steps={steps} currentStep={currentStep} onStepClick={setCurrentStep} />
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-2xl text-foreground">{steps[currentStep - 1].title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CurrentStepComponent
                      data={studioData}
                      onComplete={handleStepComplete}
                      onBack={handleStepBack}
                      canGoBack={currentStep > 1}
                    />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
