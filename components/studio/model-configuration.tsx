"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Settings, Zap, Clock } from "lucide-react"

interface ModelConfigurationProps {
  data: any
  onComplete: (data: any) => void
  onBack: () => void
  canGoBack: boolean
}

export function ModelConfiguration({ data, onComplete, onBack, canGoBack }: ModelConfigurationProps) {
  const [modelName, setModelName] = useState(data.modelConfig?.name || "")
  const [modelDescription, setModelDescription] = useState(data.modelConfig?.description || "")
  const [trainingSteps, setTrainingSteps] = useState(data.modelConfig?.trainingSteps || [1000])
  const [learningRate, setLearningRate] = useState(data.modelConfig?.learningRate || [0.0001])
  const [isTraining, setIsTraining] = useState(false)
  const [trainingProgress, setTrainingProgress] = useState(0)
  const [trainingStep, setTrainingStep] = useState(0)

  const estimatedTime = Math.round((trainingSteps[0] / 100) * 2) // Rough estimate

  const startTraining = () => {
    setIsTraining(true)
    setTrainingProgress(0)
    setTrainingStep(0)

    const interval = setInterval(() => {
      setTrainingProgress((prev) => {
        const newProgress = prev + 2
        setTrainingStep(Math.round((newProgress / 100) * trainingSteps[0]))

        if (newProgress >= 100) {
          clearInterval(interval)
          setIsTraining(false)
          setTimeout(() => {
            onComplete({
              modelConfig: {
                name: modelName,
                description: modelDescription,
                trainingSteps: trainingSteps[0],
                learningRate: learningRate[0],
              },
              trainedModel: {
                id: `model_${Date.now()}`,
                name: modelName,
                status: "trained",
              },
            })
          }, 1000)
          return 100
        }
        return newProgress
      })
    }, 100)
  }

  const canStartTraining = modelName.trim() && modelDescription.trim()

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Configure Your Model</h3>
        <p className="text-muted-foreground">
          Set up your model parameters and start the fine-tuning process. This will create a personalized AI model based
          on your dataset.
        </p>
      </div>

      {!isTraining ? (
        <>
          {/* Model Information */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Settings className="w-5 h-5 mr-2 text-primary" />
                Model Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="model-name" className="text-foreground">
                  Model Name
                </Label>
                <Input
                  id="model-name"
                  value={modelName}
                  onChange={(e) => setModelName(e.target.value)}
                  placeholder="e.g., My Artistic Style Model"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="model-description" className="text-foreground">
                  Description
                </Label>
                <Textarea
                  id="model-description"
                  value={modelDescription}
                  onChange={(e) => setModelDescription(e.target.value)}
                  placeholder="Describe what makes your model unique..."
                  className="mt-1"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Training Parameters */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Zap className="w-5 h-5 mr-2 text-primary" />
                Training Parameters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label className="text-foreground">Training Steps</Label>
                  <span className="text-sm text-muted-foreground">{trainingSteps[0]} steps</span>
                </div>
                <Slider
                  value={trainingSteps}
                  onValueChange={setTrainingSteps}
                  max={2000}
                  min={500}
                  step={100}
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  More steps = better quality but longer training time
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label className="text-foreground">Learning Rate</Label>
                  <span className="text-sm text-muted-foreground">{learningRate[0]}</span>
                </div>
                <Slider
                  value={learningRate}
                  onValueChange={setLearningRate}
                  max={0.001}
                  min={0.00001}
                  step={0.00001}
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Controls how quickly the model learns from your data
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Training Summary */}
          <Card className="bg-muted/30 border-border">
            <CardContent className="p-4">
              <h4 className="font-medium text-foreground mb-3 flex items-center">
                <Clock className="w-4 h-4 mr-2 text-primary" />
                Training Summary
              </h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Base Model:</span>
                  <p className="font-medium text-foreground">{data.selectedModel?.name}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Dataset Size:</span>
                  <p className="font-medium text-foreground">{data.uploadedDataset?.length} images</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Training Steps:</span>
                  <p className="font-medium text-foreground">{trainingSteps[0]} steps</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Estimated Time:</span>
                  <p className="font-medium text-foreground">{estimatedTime} minutes</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      ) : (
        /* Training Progress */
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <Zap className="w-5 h-5 mr-2 text-primary animate-pulse" />
              Training in Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">Training Progress</span>
                <span className="text-sm text-muted-foreground">{Math.round(trainingProgress)}%</span>
              </div>
              <Progress value={trainingProgress} className="h-3" />
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Current Step:</span>
                <p className="font-medium text-foreground">
                  {trainingStep} / {trainingSteps[0]}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Status:</span>
                <p className="font-medium text-primary">Training...</p>
              </div>
            </div>

            <div className="bg-muted/30 rounded-lg p-3">
              <p className="text-sm text-muted-foreground">
                Your model is being fine-tuned with your dataset. This process cannot be interrupted. You'll be able to
                test your model once training is complete.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={onBack}
          disabled={!canGoBack || isTraining}
          className="border-border bg-transparent"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dataset
        </Button>

        {!isTraining ? (
          <Button
            onClick={startTraining}
            disabled={!canStartTraining}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Start Training
            <Zap className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <Button disabled className="bg-muted text-muted-foreground">
            Training in Progress...
          </Button>
        )}
      </div>
    </div>
  )
}
