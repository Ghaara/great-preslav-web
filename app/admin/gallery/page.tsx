"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createClient } from "@/lib/supabase/client"
import { Trash2, ExternalLink } from "lucide-react"
import { useRouter } from "next/navigation"

interface GalleryImage {
  id: string
  title: string
  description: string | null
  image_url: string
  category: string
  created_at: string
  uploaded_by: string | null
}

export default function AdminGalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadForm, setUploadForm] = useState({
    title: "",
    description: "",
    category: "screenshot",
    imageUrl: "",
    file: null as File | null,
  })
  const router = useRouter()

  useEffect(() => {
    checkAuth()
    loadImages()
  }, [])

  const checkAuth = async () => {
    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      router.push("/auth/login")
      return
    }

    const { data: adminData } = await supabase.from("admin_users").select("id").eq("id", user.id).single()

    if (!adminData) {
      router.push("/")
      return
    }
  }

  const loadImages = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("gallery_images")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) throw error
      setImages(data || [])
    } catch (error) {
      console.error("Error loading images:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileUpload = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!uploadForm.title || (!uploadForm.file && !uploadForm.imageUrl)) return

    setIsUploading(true)
    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      let imageUrl = uploadForm.imageUrl

      // If file is selected, upload to Supabase Storage
      if (uploadForm.file) {
        const fileExt = uploadForm.file.name.split(".").pop()
        const fileName = `${Date.now()}.${fileExt}`

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from("gallery-images")
          .upload(fileName, uploadForm.file)

        if (uploadError) throw uploadError

        const {
          data: { publicUrl },
        } = supabase.storage.from("gallery-images").getPublicUrl(fileName)

        imageUrl = publicUrl
      }

      // Insert image record
      const { error } = await supabase.from("gallery_images").insert({
        title: uploadForm.title,
        description: uploadForm.description || null,
        image_url: imageUrl,
        category: uploadForm.category,
        uploaded_by: user?.email || null,
      })

      if (error) throw error

      // Reset form and reload images
      setUploadForm({
        title: "",
        description: "",
        category: "screenshot",
        imageUrl: "",
        file: null,
      })
      loadImages()
    } catch (error) {
      console.error("Error uploading image:", error)
      alert("Грешка при качване на снимката")
    } finally {
      setIsUploading(false)
    }
  }

  const deleteImage = async (id: string, imageUrl: string) => {
    if (!confirm("Сигурни ли сте, че искате да изтриете тази снимка?")) return

    try {
      const supabase = createClient()

      // Delete from database
      const { error } = await supabase.from("gallery_images").delete().eq("id", id)

      if (error) throw error

      // Try to delete from storage if it's a Supabase storage URL
      if (imageUrl.includes("supabase")) {
        const fileName = imageUrl.split("/").pop()
        if (fileName) {
          await supabase.storage.from("gallery-images").remove([fileName])
        }
      }

      loadImages()
    } catch (error) {
      console.error("Error deleting image:", error)
      alert("Грешка при изтриване на снимката")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-orange-400">Управление на галерията</h1>
          <Button variant="outline" onClick={() => router.push("/admin")}>
            ← Обратно към админ панела
          </Button>
        </div>

        {/* Upload Form */}
        <Card className="bg-black/40 backdrop-blur-sm border-purple-500/20">
          <CardHeader>
            <CardTitle className="text-orange-400">Качи нова снимка</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleFileUpload} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title" className="text-orange-400">
                    Заглавие
                  </Label>
                  <Input
                    id="title"
                    value={uploadForm.title}
                    onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                    className="bg-black/20 border-purple-500/30 text-white"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="category" className="text-orange-400">
                    Категория
                  </Label>
                  <Select
                    value={uploadForm.category}
                    onValueChange={(value) => setUploadForm({ ...uploadForm, category: value })}
                  >
                    <SelectTrigger className="bg-black/20 border-purple-500/30 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="raid">Raid</SelectItem>
                      <SelectItem value="pvp">PvP</SelectItem>
                      <SelectItem value="guild-event">Guild Event</SelectItem>
                      <SelectItem value="screenshot">Screenshot</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="description" className="text-orange-400">
                  Описание
                </Label>
                <Textarea
                  id="description"
                  value={uploadForm.description}
                  onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                  className="bg-black/20 border-purple-500/30 text-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="file" className="text-orange-400">
                    Файл
                  </Label>
                  <Input
                    id="file"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setUploadForm({ ...uploadForm, file: e.target.files?.[0] || null })}
                    className="bg-black/20 border-purple-500/30 text-white"
                  />
                </div>
                <div>
                  <Label htmlFor="imageUrl" className="text-orange-400">
                    Или URL на снимка
                  </Label>
                  <Input
                    id="imageUrl"
                    type="url"
                    value={uploadForm.imageUrl}
                    onChange={(e) => setUploadForm({ ...uploadForm, imageUrl: e.target.value })}
                    className="bg-black/20 border-purple-500/30 text-white"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isUploading}
                className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
              >
                {isUploading ? "Качване..." : "Качи снимка"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Images List */}
        <Card className="bg-black/40 backdrop-blur-sm border-purple-500/20">
          <CardHeader>
            <CardTitle className="text-orange-400">Качени снимки ({images.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8 text-orange-400">Зареждане...</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {images.map((image) => (
                  <Card key={image.id} className="bg-black/20 border-purple-500/20">
                    <div className="relative">
                      <img
                        src={image.image_url || "/placeholder.svg"}
                        alt={image.title}
                        className="w-full h-32 object-cover rounded-t-lg"
                      />
                      <div className="absolute top-2 right-2 flex gap-1">
                        <Button size="sm" variant="secondary" onClick={() => window.open(image.image_url, "_blank")}>
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => deleteImage(image.id, image.image_url)}>
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-3">
                      <h4 className="font-semibold text-white text-sm">{image.title}</h4>
                      <p className="text-xs text-gray-400 mt-1">{image.category}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(image.created_at).toLocaleDateString("bg-BG")}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
