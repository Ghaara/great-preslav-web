import { ApplicationForm } from "@/components/application-form"
import { Header } from "@/components/header"
import { RecruitmentBar } from "@/components/recruitment-bar"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Clock, MessageSquare } from "lucide-react"

export default function ApplicationPage() {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50"
      style={{
        backgroundImage: `linear-gradient(rgba(248, 250, 252, 0.95), rgba(243, 232, 255, 0.9)), url('/cavernsoftime.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <RecruitmentBar />
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-orange-600 mb-4 font-serif">Кандидатствай за The Great Preslav</h1>
            <p className="text-orange-700 text-lg max-w-2xl mx-auto">
              Готов ли си да се присъединиш към нашата легендарна гилдия? Попълни апликацията по-долу и ние ще се
              свържем с теб скоро!
            </p>
          </div>

          {/* Application Process Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="text-center bg-white/80 backdrop-blur-sm border-purple-200/50">
              <CardContent className="p-4">
                <MessageSquare className="h-8 w-8 text-primary mx-auto mb-2" />
                <h3 className="font-semibold text-sm text-orange-600">1. Попълни формата</h3>
                <p className="text-xs text-orange-700 mt-1">Отговори на всички въпроси честно</p>
              </CardContent>
            </Card>
            <Card className="text-center bg-white/80 backdrop-blur-sm border-purple-200/50">
              <CardContent className="p-4">
                <Clock className="h-8 w-8 text-accent mx-auto mb-2" />
                <h3 className="font-semibold text-sm text-orange-600">2. Изчакай отговор</h3>
                <p className="text-xs text-orange-700 mt-1">Ще получиш отговор до 48 часа</p>
              </CardContent>
            </Card>
            <Card className="text-center bg-white/80 backdrop-blur-sm border-purple-200/50">
              <CardContent className="p-4">
                <CheckCircle className="h-8 w-8 text-primary mx-auto mb-2" />
                <h3 className="font-semibold text-sm text-orange-600">3. Присъедини се</h3>
                <p className="text-xs text-orange-700 mt-1">Добре дошъл в гилдията!</p>
              </CardContent>
            </Card>
          </div>

          <ApplicationForm />
        </div>
      </main>
    </div>
  )
}
