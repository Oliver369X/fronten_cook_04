"use client"

import { useState, useEffect, useCallback } from "react"
import { getWalletClient, publicClient, formatBalance, type WalletState, WEB3_ERRORS } from "@/lib/web3"
import { formatEther } from "viem"

export function useWeb3() {
  const [walletState, setWalletState] = useState<WalletState>({
    isConnected: false,
    address: null,
    chainId: null,
    balance: null,
    isLoading: false,
    error: null,
  })

  // Connect Wallet
  const connectWallet = useCallback(async () => {
    setWalletState((prev) => ({ ...prev, isLoading: true, error: null }))

    try {
      if (typeof window === "undefined" || !window.ethereum) {
        throw new Error(WEB3_ERRORS.NO_WALLET)
      }

      const walletClient = getWalletClient()
      if (!walletClient) {
        throw new Error(WEB3_ERRORS.NO_WALLET)
      }

      // Request account access
      const accounts = await walletClient.requestAddresses()
      if (accounts.length === 0) {
        throw new Error("No accounts found")
      }

      const address = accounts[0]
      const chainId = await walletClient.getChainId()

      // Get balance
      const balance = await publicClient.getBalance({ address })
      const formattedBalance = formatBalance(formatEther(balance))

      setWalletState({
        isConnected: true,
        address,
        chainId,
        balance: formattedBalance,
        isLoading: false,
        error: null,
      })

      // Store connection in localStorage
      localStorage.setItem("wallet_connected", "true")
      localStorage.setItem("wallet_address", address)
    } catch (error) {
      console.error("Wallet connection error:", error)
      setWalletState((prev) => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : "Failed to connect wallet",
      }))
    }
  }, [])

  // Disconnect Wallet
  const disconnectWallet = useCallback(() => {
    setWalletState({
      isConnected: false,
      address: null,
      chainId: null,
      balance: null,
      isLoading: false,
      error: null,
    })

    // Clear localStorage
    localStorage.removeItem("wallet_connected")
    localStorage.removeItem("wallet_address")
  }, [])

  // Auto-connect on page load if previously connected
  useEffect(() => {
    const wasConnected = localStorage.getItem("wallet_connected")
    const savedAddress = localStorage.getItem("wallet_address")

    if (wasConnected && savedAddress && window.ethereum) {
      connectWallet()
    }
  }, [connectWallet])

  // Listen for account changes
  useEffect(() => {
    if (typeof window !== "undefined" && window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnectWallet()
        } else if (accounts[0] !== walletState.address) {
          connectWallet()
        }
      }

      const handleChainChanged = () => {
        connectWallet()
      }

      window.ethereum.on("accountsChanged", handleAccountsChanged)
      window.ethereum.on("chainChanged", handleChainChanged)

      return () => {
        window.ethereum?.removeListener("accountsChanged", handleAccountsChanged)
        window.ethereum?.removeListener("chainChanged", handleChainChanged)
      }
    }
  }, [walletState.address, connectWallet, disconnectWallet])

  return {
    ...walletState,
    connectWallet,
    disconnectWallet,
  }
}
