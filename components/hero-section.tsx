"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(rgba(20, 10, 40, 0.3), rgba(40, 20, 60, 0.5)), url('/cavernsoftime.png')`,
      }}
    >
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 font-serif drop-shadow-2xl">
            The Great Preslav
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 font-medium drop-shadow-lg">
            Легендарна българска гилдия в World of Warcraft
          </p>

          <Card className="bg-card/95 backdrop-blur-md border-primary/30 mb-8 shadow-2xl shadow-primary/20">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">За нашата гилдия</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Ние сме малка група могъщи воини от Първото Българско царство, които по случайност се пренасят далеч в
                бъдещето. Сега търсим амбициозни и решителни герои, които да се присъединят към нашето приключение и да
                ни помогнат да завладеем странната вселена на Project Epoch.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg mt-4">
                Специализираме се в PvE съдържание - от Mythic+ dungeons до най-предизвикателните raid encounters.
                Организираме редовни guild events, помагаме на новите играчи и винаги сме готови за нови
                предизвикателства!
              </p>

              <div className="mt-6 pt-6 border-t border-primary/20">
                <Button
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  asChild
                >
                  <a
                    href="https://discord.gg/hfypGBhMqS"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" />
                    </svg>
                    Присъедини се към Discord
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-3" asChild>
              <a href="/application">Кандидатствай сега</a>
            </Button>
            <Button variant="secondary" size="lg" className="text-lg px-8 py-3" asChild>
              <a href="/gallery">Виж галерията</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
