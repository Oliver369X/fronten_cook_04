# 🎨 AIrtist Platform - AI & NFT Marketplace

> **The Future of AI & NFTs** - A decentralized platform where creators can fine-tune AI models, mint them as NFTs, and earn royalties from every generation.

[![Next.js](https://img.shields.io/badge/Next.js-15.2.4-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.9-38B2AC)](https://tailwindcss.com/)
[![Web3](https://img.shields.io/badge/Web3-Viem-orange)](https://viem.sh/)
[![Mantle](https://img.shields.io/badge/Mantle-Cookathon%2004-green)](https://www.mantle.xyz/)

## 🚀 Project Overview

AIrtist Platform is a revolutionary Web3 application that democratizes AI model creation and monetization. Built for the **Mantle Cookathon 04**, this platform enables creators to:

- **Fine-tune AI models** with custom datasets
- **Mint models as NFTs** on the Mantle network
- **Earn royalties** from every model usage
- **Create and trade** AI-generated content
- **Build sustainable income streams** through decentralized AI

## ✨ Key Features

### 🎯 Core Functionality
- **AI Fine-Tuning Studio** - 4-step process for model creation
- **Real-time Generation Playground** - Interactive image creation with drawing tools
- **NFT Marketplace** - Browse, purchase, and trade AI models
- **Creator Dashboard** - Analytics, earnings tracking, and model management
- **Web3 Integration** - Full wallet connectivity and smart contract interactions

### 🎨 User Experience
- **Responsive Design** - Works perfectly on all devices
- **Dark/Light Themes** - Customizable interface
- **Bilingual Support** - English and Spanish
- **Smooth Animations** - Professional UI/UX with micro-interactions
- **Real-time Updates** - Live generation and instant feedback

### 🔗 Web3 Features
- **Wallet Integration** - Connect with MetaMask, WalletConnect, and more
- **NFT Minting** - Mint AI models as unique digital assets
- **Royalty System** - Automated royalty distribution to creators
- **Smart Contracts** - Deployed on Mantle network
- **IPFS Storage** - Decentralized metadata storage

## 🏗️ Architecture

```
ai-nft-platform/
├── app/                    # Next.js 15 App Router
│   ├── create/            # AI Fine-Tuning Studio
│   ├── dashboard/         # Creator Analytics & Management
│   ├── gallery/           # Community Showcase
│   ├── marketplace/       # NFT Trading Platform
│   └── playground/        # Real-time AI Generation
├── components/            # Reusable UI Components
│   ├── web3/             # Web3 Integration Components
│   ├── studio/           # AI Model Creation Tools
│   ├── marketplace/      # Trading Interface
│   └── ui/               # Design System Components
├── hooks/                # Custom React Hooks
├── lib/                  # Utilities & Configurations
└── contexts/             # React Context Providers
```

## 🛠️ Technology Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library

### Web3 & Blockchain
- **Viem** - TypeScript interface for Ethereum
- **Mantle Network** - Layer 2 scaling solution
- **IPFS** - Decentralized file storage
- **Smart Contracts** - Solidity-based NFT contracts

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **pnpm** - Fast package manager
- **PostCSS** - CSS processing

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm
- MetaMask or compatible Web3 wallet

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/ai-nft-platform.git
cd ai-nft-platform
```

2. **Install dependencies**
```bash
pnpm install
# or
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

4. **Run the development server**
```bash
pnpm dev
# or
npm run dev
```

5. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Environment Variables

Create a `.env.local` file with the following variables:

```env
# Web3 Configuration
NEXT_PUBLIC_MANTLE_RPC_URL=your_mantle_rpc_url
NEXT_PUBLIC_CONTRACT_ADDRESS=your_nft_contract_address

# IPFS Configuration
NEXT_PUBLIC_IPFS_GATEWAY=https://gateway.pinata.cloud/ipfs/

# AI Model API (for future integration)
NEXT_PUBLIC_AI_API_URL=your_ai_api_url
NEXT_PUBLIC_AI_API_KEY=your_ai_api_key
```

## 📱 Platform Sections

### 🏠 Homepage
- Hero section with animated particles
- How it works explanation
- Featured AI models showcase
- Recent community creations

### 🎨 AI Fine-Tuning Studio (`/create`)
1. **Model Selection** - Choose from base AI models
2. **Dataset Upload** - Upload custom training data
3. **Configuration** - Set training parameters
4. **Preview & Test** - Generate sample outputs

### 🎮 Generation Playground (`/playground`)
- Real-time image generation
- Interactive drawing tools
- Parameter controls
- Excalidraw integration
- Image history and favorites

### 🛒 NFT Marketplace (`/marketplace`)
- Browse AI models by category
- Advanced filtering and search
- Price comparison tools
- Purchase and trading interface

### 📊 Creator Dashboard (`/dashboard`)
- Performance analytics
- Earnings tracking
- Model management
- Community engagement metrics

### 🖼️ Community Gallery (`/gallery`)
- Showcase of AI-generated art
- Social features (likes, comments)
- Creator profiles
- Trending collections

## 🔧 Development

### Available Scripts

```bash
# Development
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint

# Database (future)
pnpm db:generate  # Generate database schema
pnpm db:push      # Push schema changes
pnpm db:studio    # Open database studio
```

### Code Structure

- **Components**: Reusable UI components with TypeScript interfaces
- **Hooks**: Custom React hooks for Web3, AI, and state management
- **Utils**: Helper functions and utilities
- **Types**: TypeScript type definitions
- **Styles**: Global styles and theme configuration

## 🌐 Web3 Integration

### Smart Contracts
- **AIModelNFT**: ERC-721 contract for AI model NFTs
- **RoyaltyEngine**: Automated royalty distribution
- **Marketplace**: Trading and auction functionality

### Wallet Support
- MetaMask
- WalletConnect
- Coinbase Wallet
- Trust Wallet

### Network Support
- **Mantle Mainnet** - Primary network
- **Mantle Testnet** - Development and testing
- **Ethereum Mainnet** - Future expansion

## 🎯 Mantle Cookathon 04 Focus

This project is specifically designed for the **Mantle Cookathon 04** with the following objectives:

### 🏆 Competition Goals
- **Innovation**: First decentralized AI model marketplace
- **Utility**: Real-world use case for AI creators
- **Scalability**: Built on Mantle's high-performance L2
- **Community**: Empowering creators and collectors

### 🔥 Unique Value Proposition
- **AI + NFTs**: Novel combination of AI fine-tuning and NFT technology
- **Creator Economy**: Sustainable monetization for AI developers
- **Accessibility**: User-friendly interface for non-technical users
- **Interoperability**: Cross-chain compatibility and standards

## 📈 Roadmap

### Phase 1: MVP (Current)
- ✅ Core platform development
- ✅ Web3 integration
- ✅ UI/UX implementation
- ✅ Basic AI model creation

### Phase 2: AI Integration
- 🔄 AI model training backend
- 🔄 Real-time generation API
- 🔄 Model performance optimization
- 🔄 Advanced fine-tuning options

### Phase 3: Advanced Features
- 📋 Social features and communities
- 📋 Advanced analytics and insights
- 📋 Mobile application
- 📋 Cross-chain expansion
- 📋 AI model marketplace
- 📋 Creator tools and SDK
- 📋 Enterprise solutions


## 🤝 Contributing

We welcome contributions from the community! Please read our contributing guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use conventional commits
- Write comprehensive tests
- Update documentation
- Follow the design system


## 🙏 Acknowledgments

- **Mantle Network** for providing the infrastructure
- **Next.js Team** for the amazing framework
- **Vercel** for deployment and hosting


---

<div align="center">

**Built with ❤️ for the Mantle Cookathon 04**

*Empowering creators through AI and Web3 technology*

[![Mantle](https://img.shields.io/badge/Mantle-Cookathon%2004-green)](https://www.mantle.xyz/)
[![Web3](https://img.shields.io/badge/Web3-AI%20%26%20NFTs-orange)](https://web3.foundation/)

</div>
