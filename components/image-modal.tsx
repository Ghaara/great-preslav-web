"use client"

import { useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X, Download, Share2 } from "lucide-react"

interface GalleryImage {
  id: string
  src: string
  title: string
  description: string
  category: "raid" | "pvp" | "guild-event" | "screenshot"
  date: string
  uploadedBy: string
}

interface ImageModalProps {
  image: GalleryImage
  isOpen: boolean
  onClose: () => void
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

export function ImageModal({ image, isOpen, onClose }: ImageModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = "unset"
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleDownload = () => {
    // Placeholder for download functionality
    console.log("Download image:", image.id)
  }

  const handleShare = async () => {
    try {
      // Check if Web Share API is supported and available
      if (navigator.share && navigator.canShare) {
        const shareData = {
          title: image.title,
          text: image.description,
          url: window.location.href,
        }

        // Check if the data can be shared
        if (navigator.canShare(shareData)) {
          await navigator.share(shareData)
        } else {
          // Fallback to clipboard
          fallbackShare()
        }
      } else {
        // Fallback to clipboard
        fallbackShare()
      }
    } catch (error) {
      // Handle user cancellation or other errors silently
      if (error instanceof Error && error.name !== "AbortError") {
        console.log("[v0] Share failed, using fallback:", error.message)
        fallbackShare()
      }
    }
  }

  const fallbackShare = async () => {
    try {
      const shareText = `${image.title} - ${image.description}\n${window.location.href}`
      await navigator.clipboard.writeText(shareText)

      // Show a temporary notification (you could replace this with a toast)
      const originalText = document.querySelector("[data-share-btn]")?.textContent
      const shareBtn = document.querySelector("[data-share-btn]")
      if (shareBtn) {
        shareBtn.textContent = "Копирано!"
        setTimeout(() => {
          shareBtn.textContent = originalText || "Сподели"
        }, 2000)
      }
    } catch (clipboardError) {
      console.log("[v0] Clipboard fallback failed:", clipboardError)
      // Final fallback - just log the action
      console.log("Share attempted for:", image.title)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2 z-10 bg-black/50 text-white hover:bg-black/70"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>

          <img
            src={image.src || "/placeholder.svg"}
            alt={image.title}
            className="w-full h-auto max-h-[60vh] object-contain bg-muted"
          />
        </div>

        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold text-foreground">{image.title}</h2>
                <Badge className={categoryColors[image.category]}>{categoryLabels[image.category]}</Badge>
              </div>
              <p className="text-muted-foreground mb-4">{image.description}</p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>
                  Качено от: <span className="font-medium">{image.uploadedBy}</span>
                </span>
                <span>Дата: {new Date(image.date).toLocaleDateString("bg-BG")}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="h-4 w-4 mr-2" />
              Изтегли
            </Button>
            <Button variant="outline" size="sm" onClick={handleShare} data-share-btn>
              <Share2 className="h-4 w-4 mr-2" />
              Сподели
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
