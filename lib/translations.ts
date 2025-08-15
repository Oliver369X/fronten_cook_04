export const translations = {
  en: {
    // Navigation
    nav: {
      create: "Create",
      playground: "Playground",
      marketplace: "Marketplace",
      gallery: "Gallery",
      dashboard: "Dashboard",
      connectWallet: "Connect Wallet",
    },
    // Hero Section
    hero: {
      title: "Create, Train & Trade",
      subtitle: "AI Models as NFTs",
      description:
        "The first decentralized platform where creators can fine-tune AI models, mint them as NFTs, and earn royalties from every generation.",
      startCreating: "Start Creating",
      exploreModels: "Explore Models",
      stats: {
        creators: "Active Creators",
        models: "AI Models",
        generated: "Images Generated",
      },
    },
    // How It Works
    howItWorks: {
      title: "How It Works",
      subtitle: "Transform your creativity into valuable AI assets in 4 simple steps",
      steps: {
        step1: {
          title: "Fine-Tune AI Models",
          description: "Upload your dataset and customize AI models to match your unique style and vision.",
        },
        step2: {
          title: "Mint as NFTs",
          description: "Convert your trained models into tradeable NFTs on the blockchain with full ownership rights.",
        },
        step3: {
          title: "Earn Royalties",
          description: "Get paid every time someone uses your AI model to generate images or art.",
        },
        step4: {
          title: "Build Community",
          description: "Share your creations, discover new models, and connect with other AI artists.",
        },
      },
    },
    // Featured Models
    featured: {
      title: "Featured AI Models",
      subtitle: "Discover the most popular and highest-rated AI models from our creator community",
      viewAll: "View All Models",
      rating: "Rating",
      generations: "generations",
      price: "Price per use",
    },
    // Recent Creations
    recent: {
      title: "Recent Community Creations",
      subtitle: "Explore the latest AI-generated artwork from our vibrant creator community",
      viewGallery: "View Full Gallery",
      likes: "likes",
      createdWith: "Created with",
    },
    // Footer
    footer: {
      description: "The decentralized platform for AI creators to monetize their models through NFTs.",
      product: "Product",
      community: "Community",
      support: "Support",
      legal: "Legal",
      links: {
        create: "Create Models",
        marketplace: "Marketplace",
        playground: "Playground",
        gallery: "Gallery",
        discord: "Discord",
        twitter: "Twitter",
        blog: "Blog",
        documentation: "Documentation",
        help: "Help Center",
        contact: "Contact Us",
        terms: "Terms of Service",
        privacy: "Privacy Policy",
      },
    },
  },
  es: {
    // Navegación
    nav: {
      create: "Crear",
      playground: "Laboratorio",
      marketplace: "Mercado",
      gallery: "Galería",
      dashboard: "Panel",
      connectWallet: "Conectar Wallet",
    },
    // Sección Hero
    hero: {
      title: "Crea, Entrena y Comercia",
      subtitle: "Modelos de IA como NFTs",
      description:
        "La primera plataforma descentralizada donde los creadores pueden entrenar modelos de IA, convertirlos en NFTs y ganar regalías por cada generación.",
      startCreating: "Empezar a Crear",
      exploreModels: "Explorar Modelos",
      stats: {
        creators: "Creadores Activos",
        models: "Modelos de IA",
        generated: "Imágenes Generadas",
      },
    },
    // Cómo Funciona
    howItWorks: {
      title: "Cómo Funciona",
      subtitle: "Transforma tu creatividad en activos de IA valiosos en 4 simples pasos",
      steps: {
        step1: {
          title: "Entrena Modelos de IA",
          description: "Sube tu dataset y personaliza modelos de IA para que coincidan con tu estilo y visión únicos.",
        },
        step2: {
          title: "Convierte en NFTs",
          description:
            "Transforma tus modelos entrenados en NFTs comerciables en blockchain con derechos de propiedad completos.",
        },
        step3: {
          title: "Gana Regalías",
          description: "Recibe pagos cada vez que alguien use tu modelo de IA para generar imágenes o arte.",
        },
        step4: {
          title: "Construye Comunidad",
          description: "Comparte tus creaciones, descubre nuevos modelos y conecta con otros artistas de IA.",
        },
      },
    },
    // Modelos Destacados
    featured: {
      title: "Modelos de IA Destacados",
      subtitle: "Descubre los modelos de IA más populares y mejor valorados de nuestra comunidad de creadores",
      viewAll: "Ver Todos los Modelos",
      rating: "Valoración",
      generations: "generaciones",
      price: "Precio por uso",
    },
    // Creaciones Recientes
    recent: {
      title: "Creaciones Recientes de la Comunidad",
      subtitle: "Explora las últimas obras de arte generadas por IA de nuestra vibrante comunidad de creadores",
      viewGallery: "Ver Galería Completa",
      likes: "me gusta",
      createdWith: "Creado con",
    },
    // Footer
    footer: {
      description: "La plataforma descentralizada para que los creadores de IA moneticen sus modelos a través de NFTs.",
      product: "Producto",
      community: "Comunidad",
      support: "Soporte",
      legal: "Legal",
      links: {
        create: "Crear Modelos",
        marketplace: "Mercado",
        playground: "Laboratorio",
        gallery: "Galería",
        discord: "Discord",
        twitter: "Twitter",
        blog: "Blog",
        documentation: "Documentación",
        help: "Centro de Ayuda",
        contact: "Contáctanos",
        terms: "Términos de Servicio",
        privacy: "Política de Privacidad",
      },
    },
  },
}

export type Language = "en" | "es"
export type TranslationKey = keyof typeof translations.en
