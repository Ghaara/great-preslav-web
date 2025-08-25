"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Upload, Trash2, Edit, Plus } from "lucide-react"

interface GalleryImage {
  id: string
  src: string
  title: string
  description: string
  category: "raid" | "pvp" | "guild-event" | "screenshot"
  uploadedBy: string
  uploadedAt: string
}

const mockImages: GalleryImage[] = [
  {
    id: "1",
    src: "/epic-raid-boss-fight-in-world-of-warcraft-dungeon.png",
    title: "Mythic Fyrakk Kill",
    description: "Първото ни убийство на Fyrakk в Mythic difficulty!",
    category: "raid",
    uploadedBy: "Admin",
    uploadedAt: "2024-01-15",
  },
  {
    id: "2",
    src: "/world-of-warcraft-guild-group-photo-in-stormwind.png",
    title: "Guild Meeting в Stormwind",
    description: "Месечната ни среща пред Cathedral of Light",
    category: "guild-event",
    uploadedBy: "Admin",
    uploadedAt: "2024-01-10",
  },
]

const categoryLabels = {
  raid: "Raid",
  pvp: "PvP",
  "guild-event": "Guild Event",
  screenshot: "Screenshot",
}

export function GalleryManager() {
  const [images, setImages] = useState(mockImages)
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [editingImage, setEditingImage] = useState<GalleryImage | null>(null)
  const [uploadForm, setUploadForm] = useState({
    title: "",
    description: "",
    category: "" as keyof typeof categoryLabels,
  })

  const handleDelete = (id: string) => {
    if (confirm("Сигурен ли си, че искаш да изтриеш тази снимка?")) {
      setImages((prev) => prev.filter((img) => img.id !== id))
    }
  }

  const handleUpload = () => {
    if (!uploadForm.title || !uploadForm.category) return

    const newImage: GalleryImage = {
      id: Date.now().toString(),
      src: "/new-uploaded-image.png",
      title: uploadForm.title,
      description: uploadForm.description,
      category: uploadForm.category,
      uploadedBy: "Admin",
      uploadedAt: new Date().toISOString().split("T")[0],
    }

    setImages((prev) => [newImage, ...prev])
    setUploadForm({ title: "", description: "", category: "" as keyof typeof categoryLabels })
    setIsUploadModalOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Управление на галерията</h2>
        <Button onClick={() => setIsUploadModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Качи снимка
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image) => (
          <Card key={image.id} className="overflow-hidden">
            <div className="relative">
              <img src={image.src || "/placeholder.svg"} alt={image.title} className="w-full h-48 object-cover" />
              <div className="absolute top-2 right-2">
                <Badge>{categoryLabels[image.category]}</Badge>
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold text-foreground mb-2">{image.title}</h3>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{image.description}</p>
              <div className="flex justify-between items-center text-xs text-muted-foreground mb-3">
                <span>От: {image.uploadedBy}</span>
                <span>{new Date(image.uploadedAt).toLocaleDateString("bg-BG")}</span>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={() => setEditingImage(image)}>
                  <Edit className="h-4 w-4 mr-1" />
                  Редактирай
                </Button>
                <Button variant="destructive" size="sm" onClick={() => handleDelete(image.id)}>
                  <Trash2 className="h-4 w-4 mr-1" />
                  Изтрий
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Качи нова снимка</span>
                <Button variant="ghost" size="sm" onClick={() => setIsUploadModalOpen(false)}>
                  ✕
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="upload-title">Заглавие *</Label>
                <Input
                  id="upload-title"
                  value={uploadForm.title}
                  onChange={(e) => setUploadForm((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Заглавие на снимката"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="upload-description">Описание</Label>
                <Textarea
                  id="upload-description"
                  value={uploadForm.description}
                  onChange={(e) => setUploadForm((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Описание на снимката"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="upload-category">Категория *</Label>
                <Select
                  value={uploadForm.category}
                  onValueChange={(value) =>
                    setUploadForm((prev) => ({ ...prev, category: value as keyof typeof categoryLabels }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Избери категория" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(categoryLabels).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Файл</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                  <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Кликни или влачи файл тук</p>
                  <p className="text-xs text-muted-foreground mt-1">PNG, JPG до 5MB</p>
                </div>
              </div>

              <div className="flex space-x-2">
                <Button variant="outline" onClick={() => setIsUploadModalOpen(false)} className="flex-1">
                  Отказ
                </Button>
                <Button onClick={handleUpload} className="flex-1">
                  Качи
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Edit Modal */}
      {editingImage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Редактирай снимка</span>
                <Button variant="ghost" size="sm" onClick={() => setEditingImage(null)}>
                  ✕
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Заглавие</Label>
                <Input
                  value={editingImage.title}
                  onChange={(e) => setEditingImage((prev) => prev && { ...prev, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Описание</Label>
                <Textarea
                  value={editingImage.description}
                  onChange={(e) => setEditingImage((prev) => prev && { ...prev, description: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" onClick={() => setEditingImage(null)} className="flex-1">
                  Отказ
                </Button>
                <Button
                  onClick={() => {
                    setImages((prev) => prev.map((img) => (img.id === editingImage.id ? editingImage : img)))
                    setEditingImage(null)
                  }}
                  className="flex-1"
                >
                  Запази
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
