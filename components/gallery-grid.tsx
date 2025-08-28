"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ImageModal } from "@/components/image-modal"
import { Upload } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

interface GalleryImage {
  id: string
  title: string
  description: string | null
  image_url: string
  category: string
  created_at: string
  uploaded_by: string | null
}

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

// Fallback images for when database table doesn't exist
const fallbackImages: GalleryImage[] = [
  {
    id: "1",
    title: "Epic Raid Boss Fight",
    description: "Нашата гилдия се бори с могъщ boss в подземие",
    image_url: "/epic-raid-boss-fight-in-world-of-warcraft-dungeon.png",
    category: "raid",
    created_at: new Date().toISOString(),
    uploaded_by: "Guild Master",
  },
  {
    id: "2",
    title: "Guild Group Photo",
    description: "Снимка на цялата гилдия в Stormwind",
    image_url: "/world-of-warcraft-guild-group-photo-in-stormwind.png",
    category: "guild-event",
    created_at: new Date().toISOString(),
    uploaded_by: "Guild Master",
  },
  {
    id: "3",
    title: "PvP Victory",
    description: "Победа в battleground",
    image_url: "/epic-pvp-battleground-victory-in-world-of-warcraft.png",
    category: "pvp",
    created_at: new Date().toISOString(),
    uploaded_by: "Guild Master",
  },
]

export function GalleryGrid() {
  const [images, setImages] = useState<GalleryImage[]>([])
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [isLoading, setIsLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    loadImages()
    checkAdminStatus()
  }, [])

  const loadImages = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("gallery_images")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) {
        console.log("[v0] Database table not found, using fallback images:", error.message)
        setImages(fallbackImages)
      } else {
        setImages(data || [])
      }
    } catch (error) {
      console.log("[v0] Database error, using fallback images:", error)
      setImages(fallbackImages)
    } finally {
      setIsLoading(false)
    }
  }

  const checkAdminStatus = async () => {
    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (user) {
        const { data } = await supabase.from("admin_users").select("id").eq("id", user.id).single()

        setIsAdmin(!!data)
      }
    } catch (error) {
      console.error("Error checking admin status:", error)
    }
  }

  const filteredImages = selectedCategory === "all" ? images : images.filter((img) => img.category === selectedCategory)

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-orange-400">Зареждане на снимки...</div>
      </div>
    )
  }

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

        {isAdmin && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => (window.location.href = "/admin")}
            className="flex items-center gap-2"
          >
            <Upload className="h-4 w-4" />
            Админ панел
          </Button>
        )}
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
                src={image.image_url || "/placeholder.svg"}
                alt={image.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2">
                <Badge className={categoryColors[image.category as keyof typeof categoryColors] || "bg-secondary"}>
                  {categoryLabels[image.category as keyof typeof categoryLabels] || image.category}
                </Badge>
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {image.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{image.description || "Няма описание"}</p>
              <div className="flex justify-between items-center text-xs text-muted-foreground">
                <span>От: {image.uploaded_by || "Неизвестен"}</span>
                <span>{new Date(image.created_at).toLocaleDateString("bg-BG")}</span>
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
        <ImageModal
          image={{
            ...selectedImage,
            src: selectedImage.image_url,
            date: selectedImage.created_at,
            uploadedBy: selectedImage.uploaded_by || "Неизвестен",
          }}
          isOpen={!!selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </div>
  )
}
