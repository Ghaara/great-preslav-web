import { GalleryGrid } from "@/components/gallery-grid"
import { Header } from "@/components/header"
import { RecruitmentBar } from "@/components/recruitment-bar"

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-background">
      <RecruitmentBar />
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4 font-serif">Галерия</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Разгледайте най-добрите моменти от нашите приключения в World of Warcraft - epic raid victories, guild
            events и незабравими screenshot-и от Азерот.
          </p>
        </div>
        <GalleryGrid />
      </main>
    </div>
  )
}
