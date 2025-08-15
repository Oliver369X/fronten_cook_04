"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useWeb3 } from "@/hooks/use-web3"
import { formatAddress } from "@/lib/web3"
import { Wallet, ExternalLink, Copy, LogOut, AlertCircle } from "lucide-react"
import { useState } from "react"

interface WalletConnectProps {
  variant?: "button" | "card"
  showBalance?: boolean
}

export function WalletConnect({ variant = "button", showBalance = true }: WalletConnectProps) {
  const { isConnected, address, balance, isLoading, error, connectWallet, disconnectWallet } = useWeb3()
  const [copied, setCopied] = useState(false)

  const copyAddress = async () => {
    if (address) {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (variant === "card") {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Wallet className="h-5 w-5" />
            <span>Wallet Connection</span>
          </CardTitle>
          <CardDescription>
            {isConnected ? "Your wallet is connected" : "Connect your Web3 wallet to get started"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="flex items-center space-x-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
              <AlertCircle className="h-4 w-4 text-destructive" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          {!isConnected ? (
            <Button
              onClick={connectWallet}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
            >
              <Wallet className="mr-2 h-4 w-4" />
              {isLoading ? "Connecting..." : "Connect Wallet"}
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="space-y-1">
                  <p className="text-sm font-medium">Connected Address</p>
                  <div className="flex items-center space-x-2">
                    <code className="text-sm">{formatAddress(address!)}</code>
                    <Button size="sm" variant="ghost" onClick={copyAddress}>
                      <Copy className="h-3 w-3" />
                    </Button>
                    {copied && (
                      <Badge variant="secondary" className="text-xs">
                        Copied!
                      </Badge>
                    )}
                  </div>
                </div>
                <Badge variant="secondary">Connected</Badge>
              </div>

              {showBalance && balance && (
                <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <p className="text-sm font-medium">Balance</p>
                  <p className="text-sm font-mono">{balance} ETH</p>
                </div>
              )}

              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  <ExternalLink className="mr-2 h-3 w-3" />
                  View on Explorer
                </Button>
                <Button variant="outline" size="sm" onClick={disconnectWallet}>
                  <LogOut className="mr-2 h-3 w-3" />
                  Disconnect
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    )
  }

  // Button variant
  if (!isConnected) {
    return (
      <Button
        onClick={connectWallet}
        disabled={isLoading}
        className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
      >
        <Wallet className="mr-2 h-4 w-4" />
        {isLoading ? "Connecting..." : "Connect Wallet"}
      </Button>
    )
  }

  return (
    <div className="flex items-center space-x-2">
      {showBalance && balance && (
        <Badge variant="secondary" className="hidden sm:inline-flex">
          {balance} ETH
        </Badge>
      )}
      <Button variant="outline" onClick={disconnectWallet}>
        <Wallet className="mr-2 h-4 w-4" />
        <span className="hidden sm:inline">{formatAddress(address!)}</span>
        <span className="sm:hidden">Wallet</span>
      </Button>
    </div>
  )
}
