"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ImageModal } from "@/components/image-modal"
import { Upload } from "lucide-react"

interface GalleryImage {
  id: string
  src: string
  title: string
  description: string
  category: "raid" | "pvp" | "guild-event" | "screenshot"
  date: string
  uploadedBy: string
}

const mockImages: GalleryImage[] = [
  {
    id: "1",
    src: "/epic-raid-boss-fight-in-world-of-warcraft-dungeon.png",
    title: "Mythic Fyrakk Kill",
    description: "Първото ни убийство на Fyrakk в Mythic difficulty!",
    category: "raid",
    date: "2024-01-15",
    uploadedBy: "GuildMaster",
  },
  {
    id: "2",
    src: "/world-of-warcraft-guild-group-photo-in-stormwind.png",
    title: "Guild Meeting в Stormwind",
    description: "Месечната ни среща пред Cathedral of Light",
    category: "guild-event",
    date: "2024-01-10",
    uploadedBy: "Healer123",
  },
  {
    id: "3",
    src: "/epic-pvp-battleground-victory-in-world-of-warcraft.png",
    title: "Epic Battleground Win",
    description: "Победа в Alterac Valley след 2 часа битка!",
    category: "pvp",
    date: "2024-01-08",
    uploadedBy: "PvPWarrior",
  },
  {
    id: "4",
    src: "/beautiful-world-of-warcraft-landscape-screenshot.png",
    title: "Залез в Nagrand",
    description: "Красива гледка от нашето пътешествие",
    category: "screenshot",
    date: "2024-01-05",
    uploadedBy: "Explorer99",
  },
  {
    id: "5",
    src: "/world-of-warcraft-mythic-plus-dungeon-completion.png",
    title: "Mythic+ 20 Timed",
    description: "Първият ни +20 key за сезона!",
    category: "raid",
    date: "2024-01-03",
    uploadedBy: "TankMaster",
  },
  {
    id: "6",
    src: "/world-of-warcraft-guild-achievement-celebration.png",
    title: "Guild Achievement",
    description: "Празнуване на нашето 100-то guild achievement",
    category: "guild-event",
    date: "2024-01-01",
    uploadedBy: "AchievementHunter",
  },
]

const categoryLabels = {
  raid: "Raid",
  pvp: "PvP",
  "guild-event": "Guild Event",
  screenshot: "Screenshot",
}

const categoryColors = {
  raid: "bg-primary text-primary-foreground",
  pvp: "bg-destructive text-destructive-foreground",
  "guild-event": "bg-accent text-accent-foreground",
  screenshot: "bg-secondary text-secondary-foreground",
}

export function GalleryGrid() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)

  const filteredImages =
    selectedCategory === "all" ? mockImages : mockImages.filter((img) => img.category === selectedCategory)

  return (
    <div className="space-y-6">
      {/* Filter and Upload Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("all")}
          >
            Всички
          </Button>
          {Object.entries(categoryLabels).map(([key, label]) => (
            <Button
              key={key}
              variant={selectedCategory === key ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(key)}
            >
              {label}
            </Button>
          ))}
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => setIsUploadModalOpen(true)}
          className="flex items-center gap-2"
        >
          <Upload className="h-4 w-4" />
          Качи снимка
        </Button>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredImages.map((image) => (
          <Card
            key={image.id}
            className="group cursor-pointer hover:shadow-lg transition-all duration-300 overflow-hidden"
            onClick={() => setSelectedImage(image)}
          >
            <div className="relative overflow-hidden">
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2">
                <Badge className={categoryColors[image.category]}>{categoryLabels[image.category]}</Badge>
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {image.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{image.description}</p>
              <div className="flex justify-between items-center text-xs text-muted-foreground">
                <span>От: {image.uploadedBy}</span>
                <span>{new Date(image.date).toLocaleDateString("bg-BG")}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredImages.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">Няма снимки в тази категория.</p>
        </div>
      )}

      {/* Image Modal */}
      {selectedImage && (
        <ImageModal image={selectedImage} isOpen={!!selectedImage} onClose={() => setSelectedImage(null)} />
      )}

      {/* Upload Modal Placeholder */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">Качване на снимка</h3>
              <p className="text-muted-foreground mb-4">Функционалността за качване ще бъде добавена в админ панела.</p>
              <Button variant="outline" onClick={() => setIsUploadModalOpen(false)} className="w-full">
                Затвори
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
