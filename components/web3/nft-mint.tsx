"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useWeb3 } from "@/hooks/use-web3"
import { Zap, Upload, AlertCircle, CheckCircle, ExternalLink } from "lucide-react"

interface NFTMintProps {
  modelName: string
  modelDescription: string
  modelImage: string
  onMintComplete?: (tokenId: string) => void
}

export function NFTMint({ modelName, modelDescription, modelImage, onMintComplete }: NFTMintProps) {
  const { isConnected, address } = useWeb3()
  const [mintState, setMintState] = useState<{
    isLoading: boolean
    progress: number
    step: string
    error: string | null
    success: boolean
    tokenId: string | null
    transactionHash: string | null
  }>({
    isLoading: false,
    progress: 0,
    step: "",
    error: null,
    success: false,
    tokenId: null,
    transactionHash: null,
  })

  const [mintConfig, setMintConfig] = useState({
    price: "0.01",
    royaltyPercentage: "10",
    maxUses: "1000",
  })

  const mintNFT = async () => {
    if (!isConnected || !address) {
      setMintState((prev) => ({ ...prev, error: "Please connect your wallet first" }))
      return
    }

    setMintState({
      isLoading: true,
      progress: 0,
      step: "Preparing metadata...",
      error: null,
      success: false,
      tokenId: null,
      transactionHash: null,
    })

    try {
      // Step 1: Upload metadata to IPFS (simulated)
      setMintState((prev) => ({ ...prev, progress: 25, step: "Uploading to IPFS..." }))
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Step 2: Prepare smart contract transaction
      setMintState((prev) => ({ ...prev, progress: 50, step: "Preparing transaction..." }))
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Step 3: Execute mint transaction (simulated)
      setMintState((prev) => ({ ...prev, progress: 75, step: "Minting NFT..." }))
      await new Promise((resolve) => setTimeout(resolve, 3000))

      // Step 4: Complete
      const mockTokenId = Math.floor(Math.random() * 10000).toString()
      const mockTxHash = `0x${Math.random().toString(16).substr(2, 64)}`

      setMintState({
        isLoading: false,
        progress: 100,
        step: "Complete!",
        error: null,
        success: true,
        tokenId: mockTokenId,
        transactionHash: mockTxHash,
      })

      onMintComplete?.(mockTokenId)
    } catch (error) {
      console.error("Minting error:", error)
      setMintState((prev) => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : "Failed to mint NFT",
      }))
    }
  }

  if (!isConnected) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="h-5 w-5" />
            <span>Mint as NFT</span>
          </CardTitle>
          <CardDescription>Connect your wallet to mint this AI model as an NFT</CardDescription>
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

  if (mintState.success) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span>NFT Minted Successfully!</span>
          </CardTitle>
          <CardDescription>Your AI model has been minted as an NFT</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Token ID:</span>
              <Badge variant="secondary">#{mintState.tokenId}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Transaction:</span>
              <Button variant="ghost" size="sm">
                <ExternalLink className="mr-2 h-3 w-3" />
                View on Explorer
              </Button>
            </div>
          </div>

          <div className="flex space-x-2">
            <Button className="flex-1 bg-transparent" variant="outline">
              View in Marketplace
            </Button>
            <Button className="flex-1">Share NFT</Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Zap className="h-5 w-5" />
          <span>Mint as NFT</span>
        </CardTitle>
        <CardDescription>Convert your AI model into a tradeable NFT</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {mintState.error && (
          <div className="flex items-center space-x-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
            <AlertCircle className="h-4 w-4 text-destructive" />
            <p className="text-sm text-destructive">{mintState.error}</p>
          </div>
        )}

        {mintState.isLoading && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{mintState.step}</span>
              <span className="text-sm text-muted-foreground">{mintState.progress}%</span>
            </div>
            <Progress value={mintState.progress} />
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="price">Price per Use (ETH)</Label>
            <Input
              id="price"
              value={mintConfig.price}
              onChange={(e) => setMintConfig((prev) => ({ ...prev, price: e.target.value }))}
              placeholder="0.01"
              disabled={mintState.isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="royalty">Royalty Percentage</Label>
            <Input
              id="royalty"
              value={mintConfig.royaltyPercentage}
              onChange={(e) => setMintConfig((prev) => ({ ...prev, royaltyPercentage: e.target.value }))}
              placeholder="10"
              disabled={mintState.isLoading}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="max-uses">Maximum Uses</Label>
          <Input
            id="max-uses"
            value={mintConfig.maxUses}
            onChange={(e) => setMintConfig((prev) => ({ ...prev, maxUses: e.target.value }))}
            placeholder="1000"
            disabled={mintState.isLoading}
          />
        </div>

        <div className="pt-4 border-t">
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>• Your AI model will be stored on IPFS</p>
            <p>• Smart contract will manage usage rights and royalties</p>
            <p>• You'll earn {mintConfig.royaltyPercentage}% on all secondary sales</p>
          </div>
        </div>

        <Button
          onClick={mintNFT}
          disabled={mintState.isLoading}
          className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
        >
          <Upload className="mr-2 h-4 w-4" />
          {mintState.isLoading ? "Minting..." : `Mint NFT (${mintConfig.price} ETH)`}
        </Button>
      </CardContent>
    </Card>
  )
}
