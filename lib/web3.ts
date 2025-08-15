"use client"

import { createPublicClient, createWalletClient, custom, http } from "viem"
import { mainnet, polygon, sepolia } from "viem/chains"

// Web3 Configuration
export const SUPPORTED_CHAINS = [mainnet, polygon, sepolia]
export const DEFAULT_CHAIN = sepolia // Use testnet for development

// Contract Addresses (placeholder - would be actual deployed contracts)
export const CONTRACTS = {
  AI_MODEL_NFT: "0x742d35Cc6634C0532925a3b8D0C9964E5Bda20ff",
  MARKETPLACE: "0x8ba1f109551bD432803012645Hac136c0532925a",
  ROYALTY_MANAGER: "0x9ca2f209551bD432803012645Hac136c0532925b",
} as const

// Create public client for reading blockchain data
export const publicClient = createPublicClient({
  chain: DEFAULT_CHAIN,
  transport: http(),
})

// Web3 Provider Detection
export const getWalletClient = () => {
  if (typeof window !== "undefined" && window.ethereum) {
    return createWalletClient({
      chain: DEFAULT_CHAIN,
      transport: custom(window.ethereum),
    })
  }
  return null
}

// Wallet Connection Types
export interface WalletState {
  isConnected: boolean
  address: string | null
  chainId: number | null
  balance: string | null
  isLoading: boolean
  error: string | null
}

// NFT Metadata Interface
export interface NFTMetadata {
  name: string
  description: string
  image: string
  attributes: Array<{
    trait_type: string
    value: string | number
  }>
  external_url?: string
  animation_url?: string
}

// AI Model NFT Interface
export interface AIModelNFT {
  tokenId: string
  name: string
  description: string
  creator: string
  price: string
  royaltyPercentage: number
  metadata: NFTMetadata
  isActive: boolean
  totalUses: number
  createdAt: string
}

// Utility Functions
export const formatAddress = (address: string): string => {
  if (!address) return ""
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export const formatBalance = (balance: string): string => {
  const num = Number.parseFloat(balance)
  if (num === 0) return "0"
  if (num < 0.001) return "< 0.001"
  return num.toFixed(3)
}

// Error Messages
export const WEB3_ERRORS = {
  NO_WALLET: "No Web3 wallet detected. Please install MetaMask or another Web3 wallet.",
  WRONG_NETWORK: "Please switch to the correct network.",
  USER_REJECTED: "Transaction was rejected by user.",
  INSUFFICIENT_FUNDS: "Insufficient funds for transaction.",
  CONTRACT_ERROR: "Smart contract interaction failed.",
} as const
