import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, MessageCircle, Share2, User } from "lucide-react"
import Link from "next/link"

export function RecentCreations() {
  const recentCreations = [
    {
      id: "1",
      image: "/cyberpunk-portrait.png",
      title: "Neon Warrior",
      creator: "CyberArtist",
      likes: 234,
      comments: 45,
      model: "CyberPunk Dreams",
    },
    {
      id: "2",
      image: "/magical-fantasy-landscape.png",
      title: "Mystic Forest",
      creator: "FantasyMaker",
      likes: 189,
      comments: 32,
      model: "Fantasy Realms",
    },
    {
      id: "3",
      image: "/anime-character.png",
      title: "Sakura Guardian",
      creator: "AnimeStudio",
      likes: 456,
      comments: 78,
      model: "Anime Studio",
    },
    {
      id: "4",
      image: "/abstract-modern-composition.png",
      title: "Digital Harmony",
      creator: "AbstractVision",
      likes: 123,
      comments: 21,
      model: "Abstract Visions",
    },
    {
      id: "5",
      image: "/diverse-profile-avatars.png",
      title: "Future Portraits",
      creator: "PortraitAI",
      likes: 345,
      comments: 56,
      model: "Portrait Master",
    },
    {
      id: "6",
      image: "/sci-fi-landscape.png",
      title: "Alien Worlds",
      creator: "SciFiCreator",
      likes: 278,
      comments: 43,
      model: "Sci-Fi Dreams",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">Creaciones Recientes</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Explora las últimas obras maestras creadas por nuestra comunidad de artistas
          </p>
          <Link href="/gallery">
            <Button variant="outline" size="lg">
              Ver Galería Completa
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {recentCreations.map((creation) => (
            <Card
              key={creation.id}
              className="group hover:shadow-lg transition-all duration-300 hover:border-primary/20 overflow-hidden"
            >
              <div className="relative">
                <img
                  src={creation.image || "/placeholder.svg"}
                  alt={creation.title}
                  className="w-full h-64 md:h-72 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Button size="sm" variant="secondary" className="gap-2 bg-background/80 backdrop-blur-sm">
                        <Heart className="w-4 h-4" />
                        {creation.likes}
                      </Button>
                      <Button size="sm" variant="secondary" className="gap-2 bg-background/80 backdrop-blur-sm">
                        <MessageCircle className="w-4 h-4" />
                        {creation.comments}
                      </Button>
                    </div>
                    <Button size="sm" variant="secondary" className="bg-background/80 backdrop-blur-sm">
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <CardContent className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {creation.title}
                </h3>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{creation.creator}</span>
                  </div>
                  <span className="text-xs bg-muted px-2 py-1 rounded-full">{creation.model}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    <span>{creation.likes} likes</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>{creation.comments} comentarios</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
