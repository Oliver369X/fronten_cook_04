import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Eye, Download } from "lucide-react"
import Link from "next/link"

export function FeaturedModels() {
  const featuredModels = [
    {
      id: "1",
      name: "CyberPunk Dreams",
      creator: "DigitalArtist",
      price: "0.5 ETH",
      rating: 4.9,
      uses: 1234,
      category: "Cyberpunk",
      image: "/cyberpunk-portrait.png",
      description: "Modelo especializado en arte cyberpunk futurista con neones vibrantes",
    },
    {
      id: "2",
      name: "Fantasy Realms",
      creator: "MagicCreator",
      price: "0.3 ETH",
      rating: 4.8,
      uses: 892,
      category: "Fantasy",
      image: "/magical-fantasy-landscape.png",
      description: "Crea mundos fantásticos con criaturas mágicas y paisajes épicos",
    },
    {
      id: "3",
      name: "Anime Studio",
      creator: "AnimeAI",
      price: "0.7 ETH",
      rating: 4.9,
      uses: 2156,
      category: "Anime",
      image: "/anime-character.png",
      description: "Estilo anime profesional con personajes detallados y expresivos",
    },
    {
      id: "4",
      name: "Abstract Visions",
      creator: "ModernArt",
      price: "0.4 ETH",
      rating: 4.7,
      uses: 567,
      category: "Abstract",
      image: "/abstract-modern-composition.png",
      description: "Arte abstracto moderno con composiciones geométricas únicas",
    },
  ]

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 gradient-text">Modelos Destacados</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 slide-up-animation">
            Descubre los modelos de IA más populares y creativos de nuestra comunidad
          </p>
          <Link href="/marketplace">
            <Button variant="outline" size="lg" className="mb-8 bg-transparent hover-lift pulse-glow">
              Ver Todos los Modelos
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {featuredModels.map((model, index) => (
            <Card
              key={model.id}
              className="group hover:shadow-lg transition-all duration-300 hover:border-primary/20 hover-lift stagger-animation"
            >
              <CardHeader className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={model.image || "/placeholder.svg"}
                    alt={model.name}
                    className="w-full h-48 md:h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm pulse-glow">
                      {model.category}
                    </Badge>
                  </div>
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-background/80 backdrop-blur-sm rounded-full px-2 py-1 float-animation">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-medium">{model.rating}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {model.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{model.description}</p>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <span>por {model.creator}</span>
                  <div className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    <span>{model.uses}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary gradient-text">{model.price}</span>
                  <Button size="sm" className="gap-2 hover-lift pulse-glow">
                    <Download className="w-4 h-4" />
                    Usar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
