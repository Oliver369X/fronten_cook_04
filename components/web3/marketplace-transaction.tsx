"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useWeb3 } from "@/hooks/use-web3"
import { ShoppingCart, AlertCircle, CheckCircle, ExternalLink } from "lucide-react"

interface MarketplaceTransactionProps {
  modelId: string
  modelName: string
  price: string
  creatorAddress: string
  onPurchaseComplete?: () => void
}

export function MarketplaceTransaction({
  modelId,
  modelName,
  price,
  creatorAddress,
  onPurchaseComplete,
}: MarketplaceTransactionProps) {
  const { isConnected, address, balance } = useWeb3()
  const [transactionState, setTransactionState] = useState<{
    isLoading: boolean
    progress: number
    step: string
    error: string | null
    success: boolean
    transactionHash: string | null
  }>({
    isLoading: false,
    progress: 0,
    step: "",
    error: null,
    success: false,
    transactionHash: null,
  })

  const purchaseModel = async () => {
    if (!isConnected || !address) {
      setTransactionState((prev) => ({ ...prev, error: "Please connect your wallet first" }))
      return
    }

    // Check if user has sufficient balance
    const priceNum = Number.parseFloat(price)
    const balanceNum = Number.parseFloat(balance || "0")

    if (balanceNum < priceNum) {
      setTransactionState((prev) => ({ ...prev, error: "Insufficient balance for this purchase" }))
      return
    }

    setTransactionState({
      isLoading: true,
      progress: 0,
      step: "Preparing transaction...",
      error: null,
      success: false,
      transactionHash: null,
    })

    try {
      // Step 1: Approve spending (if needed)
      setTransactionState((prev) => ({ ...prev, progress: 25, step: "Approving transaction..." }))
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Step 2: Execute purchase
      setTransactionState((prev) => ({ ...prev, progress: 50, step: "Processing purchase..." }))
      await new Promise((resolve) => setTimeout(resolve, 2500))

      // Step 3: Update ownership records
      setTransactionState((prev) => ({ ...prev, progress: 75, step: "Updating ownership..." }))
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Step 4: Complete
      const mockTxHash = `0x${Math.random().toString(16).substr(2, 64)}`

      setTransactionState({
        isLoading: false,
        progress: 100,
        step: "Purchase complete!",
        error: null,
        success: true,
        transactionHash: mockTxHash,
      })

      onPurchaseComplete?.()
    } catch (error) {
      console.error("Purchase error:", error)
      setTransactionState((prev) => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : "Failed to complete purchase",
      }))
    }
  }

  if (!isConnected) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Purchase Access</CardTitle>
          <CardDescription>Connect your wallet to purchase this AI model</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 p-4 bg-muted rounded-lg">
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Wallet connection required</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (transactionState.success) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span>Purchase Successful!</span>
          </CardTitle>
          <CardDescription>You now have access to {modelName}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Transaction:</span>
            <Button variant="ghost" size="sm">
              <ExternalLink className="mr-2 h-3 w-3" />
              View on Explorer
            </Button>
          </div>

          <div className="flex space-x-2">
            <Button className="flex-1">Start Creating</Button>
            <Button className="flex-1 bg-transparent" variant="outline">
              View in Library
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Purchase Access</CardTitle>
        <CardDescription>Get unlimited access to this AI model</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {transactionState.error && (
          <div className="flex items-center space-x-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
            <AlertCircle className="h-4 w-4 text-destructive" />
            <p className="text-sm text-destructive">{transactionState.error}</p>
          </div>
        )}

        {transactionState.isLoading && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{transactionState.step}</span>
              <span className="text-sm text-muted-foreground">{transactionState.progress}%</span>
            </div>
            <Progress value={transactionState.progress} />
          </div>
        )}

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div>
              <p className="font-medium">{modelName}</p>
              <p className="text-sm text-muted-foreground">Unlimited usage rights</p>
            </div>
            <Badge variant="secondary" className="text-lg font-bold">
              {price} ETH
            </Badge>
          </div>

          <div className="space-y-2 text-sm text-muted-foreground">
            <p>• Unlimited generations with this model</p>
            <p>• Commercial usage rights included</p>
            <p>• Support the creator with your purchase</p>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span>Your balance:</span>
            <span className="font-mono">{balance} ETH</span>
          </div>
        </div>

        <Button
          onClick={purchaseModel}
          disabled={transactionState.isLoading || Number.parseFloat(balance || "0") < Number.parseFloat(price)}
          className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          {transactionState.isLoading ? "Processing..." : `Purchase for ${price} ETH`}
        </Button>
      </CardContent>
    </Card>
  )
}
