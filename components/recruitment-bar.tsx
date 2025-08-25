"use client"

import { useState, useEffect } from "react"
import { Users, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function RecruitmentBar() {
  const [isVisible, setIsVisible] = useState(true)
  const [currentMessage, setCurrentMessage] = useState(0)

  const recruitmentMessages = [
    "🛡️ Търсим повече танкове за Mythic raids!",
    "⚡ Нуждаем се от DPS играчи за нашия core team!",
    "💚 Healers са добре дошли в нашата гилдия!",
    "🎯 Отворени позиции за всички класове и специализации!",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % recruitmentMessages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [recruitmentMessages.length])

  if (!isVisible) return null

  return (
    <div className="bg-primary text-primary-foreground py-3 px-4 relative overflow-hidden">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3 flex-1">
          <Users className="h-5 w-5 flex-shrink-0" />
          <p className="font-medium text-sm md:text-base animate-pulse">{recruitmentMessages[currentMessage]}</p>
        </div>

        <div className="flex items-center space-x-3">
          <Button
            variant="secondary"
            size="sm"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
          >
            Кандидатствай
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsVisible(false)}
            className="text-primary-foreground hover:bg-primary-foreground/20 p-1"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Animated background effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/10 to-transparent animate-pulse opacity-30"></div>
    </div>
  )
}
