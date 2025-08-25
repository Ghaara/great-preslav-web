import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Trophy, Target } from "lucide-react"

export function StatsSection() {
  return (
    <section className="py-16 bg-gradient-to-b from-background to-muted/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-foreground mb-12 font-serif">Статистики на гилдията</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="text-center hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 bg-card/90 backdrop-blur-sm border-primary/30">
            <CardHeader className="pb-3">
              <Users className="h-8 w-8 text-primary mx-auto mb-2" />
              <CardTitle className="text-2xl font-bold text-primary">70</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground font-medium">Активни членове</p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 bg-card/90 backdrop-blur-sm border-accent/30">
            <CardHeader className="pb-3">
              <Trophy className="h-8 w-8 text-accent mx-auto mb-2" />
              <CardTitle className="text-2xl font-bold text-accent">0</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground font-medium">Raid постижения</p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 bg-card/90 backdrop-blur-sm border-primary/30">
            <CardHeader className="pb-3">
              <Target className="h-8 w-8 text-primary mx-auto mb-2" />
              <CardTitle className="text-2xl font-bold text-primary">0</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground font-medium">Max 60 level</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
