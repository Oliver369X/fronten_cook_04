"use client"

import { Button } from "@/components/ui/button"
import { Download, Share, Coins, Heart } from "lucide-react"

interface GenerationActionsProps {
  currentImage: string | null
}

export function GenerationActions({ currentImage }: GenerationActionsProps) {
  const handleDownload = () => {
    if (currentImage) {
      const link = document.createElement("a")
      link.href = currentImage
      link.download = "generated-image.png"
      link.click()
    }
  }

  const handleShare = () => {
    if (currentImage && navigator.share) {
      navigator.share({
        title: "Check out my AI generated image!",
        url: currentImage,
      })
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(currentImage || "")
    }
  }

  const handleMintNFT = () => {
    // This would integrate with Web3 minting functionality
    alert("NFT minting functionality will be implemented with Web3 integration!")
  }

  const handleSaveToProfile = () => {
    // Save to user's profile/gallery
    alert("Image saved to your profile!")
  }

  if (!currentImage) return null

  return (
    <div className="flex items-center space-x-2">
      <Button variant="outline" size="sm" onClick={handleDownload}>
        <Download className="w-4 h-4 mr-1" />
        Download
      </Button>
      <Button variant="outline" size="sm" onClick={handleShare}>
        <Share className="w-4 h-4 mr-1" />
        Share
      </Button>
      <Button variant="outline" size="sm" onClick={handleSaveToProfile}>
        <Heart className="w-4 h-4 mr-1" />
        Save
      </Button>
      <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={handleMintNFT}>
        <Coins className="w-4 h-4 mr-1" />
        Mint NFT
      </Button>
    </div>
  )
}
