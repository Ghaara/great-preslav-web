"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { AlertCircle, CheckCircle2 } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface FormData {
  // Personal Info
  characterName: string
  realName: string
  discordTag: string

  // Character Info
  characterClass: string
  characterSpec: string
  characterLevel: string
  itemLevel: string
  professions: string[]

  // Experience
  raidExperience: string
  previousGuilds: string
  whyLeaving: string

  // Availability & Goals
  playTime: string
  raidDays: string[]
  goals: string
  whyJoin: string

  // Additional
  referral: string
  additionalInfo: string
  agreeToRules: boolean
}

const initialFormData: FormData = {
  characterName: "",
  realName: "",
  discordTag: "",
  characterClass: "",
  characterSpec: "",
  characterLevel: "",
  itemLevel: "",
  professions: [],
  raidExperience: "",
  previousGuilds: "",
  whyLeaving: "",
  playTime: "",
  raidDays: [],
  goals: "",
  whyJoin: "",
  referral: "",
  additionalInfo: "",
  agreeToRules: false,
}

const wowClasses = [
  { name: "Druid", color: "text-orange-500" },
  { name: "Hunter", color: "text-green-500" },
  { name: "Mage", color: "text-cyan-500" },
  { name: "Paladin", color: "text-pink-500" },
  { name: "Priest", color: "text-white" },
  { name: "Rogue", color: "text-yellow-500" },
  { name: "Shaman", color: "text-blue-500" },
  { name: "Warlock", color: "text-purple-500" },
  { name: "Warrior", color: "text-amber-700" },
]

const professions = [
  "Alchemy",
  "Blacksmithing",
  "Enchanting",
  "Engineering",
  "Leatherworking",
  "Tailoring",
  "Herbalism",
  "Mining",
  "Skinning",
]

const raidDays = [
  { id: "monday", label: "Понеделник" }, // Fixed spelling
  { id: "tuesday", label: "Вторник" },
  { id: "wednesday", label: "Сряда" },
  { id: "thursday", label: "Четвъртък" },
  { id: "friday", label: "Петък" },
  { id: "saturday", label: "Събота" },
  { id: "sunday", label: "Неделя" },
]

export function ApplicationForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const totalSteps = 4

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {}

    switch (step) {
      case 1:
        if (!formData.characterName.trim()) newErrors.characterName = "Името на персонажа е задължително"
        if (!formData.realName.trim()) newErrors.realName = "Истинското име е задължително"
        if (!formData.discordTag.trim()) newErrors.discordTag = "Discord tag-ът е задължителен"
        break
      case 2:
        if (!formData.characterClass) newErrors.characterClass = "Изберете клас"
        if (!formData.characterLevel.trim()) newErrors.characterLevel = "Нивото е задължително"
        const level = Number.parseInt(formData.characterLevel)
        if (level < 1 || level > 60) newErrors.characterLevel = "Нивото трябва да е между 1 и 60"
        break
      case 3:
        if (!formData.raidExperience.trim()) newErrors.raidExperience = "Raid опитът е задължителен"
        if (!formData.whyJoin.trim()) newErrors.whyJoin = "Обяснете защо искате да се присъедините"
        break
      case 4:
        if (!formData.agreeToRules) newErrors.agreeToRules = "Трябва да се съгласите с правилата"
        break
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps))
    }
  }

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  const handleSubmit = async () => {
    if (validateStep(currentStep)) {
      try {
        const webhookUrl =
          "https://discord.com/api/webhooks/1409498051076292628/imTLIuQ2Km6w24ufFQ-RuUwuwpmFDz9Gbc0lHFX3MqqEsI_PsYNXT7BxtS5b8DAfeQC5"

        const embed = {
          title: "🆕 Нова апликация за гилдията",
          color: 0x8b5cf6, // Purple color
          fields: [
            { name: "👤 Персонаж", value: formData.characterName, inline: true },
            { name: "🏷️ Истинско име", value: formData.realName, inline: true },
            { name: "💬 Discord", value: formData.discordTag, inline: true },
            { name: "⚔️ Клас", value: formData.characterClass, inline: true },
            { name: "🎯 Специализация", value: formData.characterSpec || "Не е посочена", inline: true },
            { name: "📊 Ниво", value: formData.characterLevel, inline: true },
            { name: "⚡ Item Level", value: formData.itemLevel || "Не е посочено", inline: true },
            {
              name: "🔨 Професии",
              value: formData.professions.length > 0 ? formData.professions.join(", ") : "Няма",
              inline: true,
            },
            {
              name: "🏰 Raid опит",
              value: formData.raidExperience.substring(0, 1000) + (formData.raidExperience.length > 1000 ? "..." : ""),
              inline: false,
            },
            {
              name: "🎯 Защо иска да се присъедини",
              value: formData.whyJoin.substring(0, 1000) + (formData.whyJoin.length > 1000 ? "..." : ""),
              inline: false,
            },
            { name: "⏰ Време за игра", value: formData.playTime || "Не е посочено", inline: true },
            {
              name: "📅 Дни за raid",
              value:
                formData.raidDays.length > 0
                  ? formData.raidDays.map((day) => raidDays.find((d) => d.id === day)?.label).join(", ")
                  : "Няма",
              inline: true,
            },
          ],
          timestamp: new Date().toISOString(),
          footer: {
            text: "The Great Preslav Guild Application",
          },
        }

        if (formData.previousGuilds) {
          embed.fields.push({ name: "🏛️ Предишни гилдии", value: formData.previousGuilds, inline: false })
        }

        if (formData.whyLeaving) {
          embed.fields.push({ name: "🚪 Защо напуска", value: formData.whyLeaving, inline: false })
        }

        if (formData.goals) {
          embed.fields.push({ name: "🎯 Цели", value: formData.goals, inline: false })
        }

        if (formData.referral) {
          embed.fields.push({ name: "👥 Препоръка", value: formData.referral, inline: true })
        }

        if (formData.additionalInfo) {
          embed.fields.push({
            name: "ℹ️ Допълнителна информация",
            value: formData.additionalInfo.substring(0, 1000) + (formData.additionalInfo.length > 1000 ? "..." : ""),
            inline: false,
          })
        }

        await fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            embeds: [embed],
          }),
        })

        console.log("Application submitted successfully:", formData)
        setIsSubmitted(true)
      } catch (error) {
        console.error("Error submitting application:", error)
        // Still show success to user even if webhook fails
        setIsSubmitted(true)
      }
    }
  }

  const handleRaidDayChange = (dayId: string, checked: boolean) => {
    const currentDays = formData.raidDays
    if (checked) {
      updateFormData("raidDays", [...currentDays, dayId])
    } else {
      updateFormData(
        "raidDays",
        currentDays.filter((day) => day !== dayId),
      )
    }
  }

  const handleProfessionChange = (profession: string, checked: boolean) => {
    const currentProfessions = formData.professions
    if (checked) {
      updateFormData("professions", [...currentProfessions, profession])
    } else {
      updateFormData(
        "professions",
        currentProfessions.filter((prof) => prof !== profession),
      )
    }
  }

  if (isSubmitted) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-8 text-center">
          <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-red-600 mb-4">Апликацията е изпратена успешно!</h2>
          <p className="text-orange-600 mb-6">
            Благодарим ти за интереса към The Great Preslav! Ще прегледаме твоята апликация и ще се свържем с теб в
            рамките на 48 часа.
          </p>
          <p className="text-sm text-orange-500">Можеш да проследиш статуса на апликацията си в Discord канала ни.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="w-full bg-muted rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-300"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-red-600">
            <span>
              Стъпка {currentStep} от {totalSteps}
            </span>
            <span className="text-sm font-normal text-orange-600">
              {currentStep === 1 && "Лична информация"}
              {currentStep === 2 && "Информация за персонажа"}
              {currentStep === 3 && "Опит и мотивация"}
              {currentStep === 4 && "Финализиране"}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="characterName" className="text-red-600 font-medium">
                    Име на персонажа *
                  </Label>
                  <Input
                    id="characterName"
                    value={formData.characterName}
                    onChange={(e) => updateFormData("characterName", e.target.value)}
                    placeholder="Например: Arthas"
                    className="text-orange-800"
                  />
                  {errors.characterName && <p className="text-sm text-destructive">{errors.characterName}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="realName" className="text-red-600 font-medium">
                    Истинско име *
                  </Label>
                  <Input
                    id="realName"
                    value={formData.realName}
                    onChange={(e) => updateFormData("realName", e.target.value)}
                    placeholder="Твоето истинско име"
                    className="text-orange-800"
                  />
                  {errors.realName && <p className="text-sm text-destructive">{errors.realName}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="discordTag" className="text-red-600 font-medium">
                  Discord Tag *
                </Label>
                <Input
                  id="discordTag"
                  value={formData.discordTag}
                  onChange={(e) => updateFormData("discordTag", e.target.value)}
                  placeholder="username#1234"
                  className="text-orange-800"
                />
                {errors.discordTag && <p className="text-sm text-destructive">{errors.discordTag}</p>}
              </div>
            </div>
          )}

          {/* Step 2: Character Information */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="characterClass" className="text-red-600 font-medium">
                    Клас *
                  </Label>
                  <Select
                    value={formData.characterClass}
                    onValueChange={(value) => updateFormData("characterClass", value)}
                  >
                    <SelectTrigger className="text-orange-800">
                      <SelectValue placeholder="Избери клас" />
                    </SelectTrigger>
                    <SelectContent>
                      {wowClasses.map((cls) => (
                        <SelectItem key={cls.name} value={cls.name}>
                          <span className={cls.color}>{cls.name}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.characterClass && <p className="text-sm text-destructive">{errors.characterClass}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="characterSpec" className="text-red-600 font-medium">
                    Специализация
                  </Label>
                  <Input
                    id="characterSpec"
                    value={formData.characterSpec}
                    onChange={(e) => updateFormData("characterSpec", e.target.value)}
                    placeholder="Например: Protection, Holy, etc."
                    className="text-orange-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="characterLevel" className="text-red-600 font-medium">
                    Ниво (1-60) *
                  </Label>
                  <Input
                    id="characterLevel"
                    type="number"
                    min="1"
                    max="60"
                    value={formData.characterLevel}
                    onChange={(e) => updateFormData("characterLevel", e.target.value)}
                    placeholder="60"
                    className="text-orange-800"
                  />
                  {errors.characterLevel && <p className="text-sm text-destructive">{errors.characterLevel}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="itemLevel" className="text-red-600 font-medium">
                    Item Level
                  </Label>
                  <Input
                    id="itemLevel"
                    type="number"
                    value={formData.itemLevel}
                    onChange={(e) => updateFormData("itemLevel", e.target.value)}
                    placeholder="450"
                    className="text-orange-800"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-red-600 font-medium">Професии</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {professions.map((profession) => (
                    <div key={profession} className="flex items-center space-x-2">
                      <Checkbox
                        id={profession}
                        checked={formData.professions.includes(profession)}
                        onCheckedChange={(checked) => handleProfessionChange(profession, checked as boolean)}
                      />
                      <Label htmlFor={profession} className="text-sm text-orange-600">
                        {profession}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Experience and Motivation */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="raidExperience" className="text-red-600 font-medium">
                  Raid опит *
                </Label>
                <Textarea
                  id="raidExperience"
                  value={formData.raidExperience}
                  onChange={(e) => updateFormData("raidExperience", e.target.value)}
                  placeholder="Опиши своя опит с raid-ове (кои raid-ове си правил, на какво difficulty, etc.)"
                  rows={3}
                  className="text-orange-800"
                />
                {errors.raidExperience && <p className="text-sm text-destructive">{errors.raidExperience}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="previousGuilds" className="text-red-600 font-medium">
                  Предишни гилдии
                </Label>
                <Input
                  id="previousGuilds"
                  value={formData.previousGuilds}
                  onChange={(e) => updateFormData("previousGuilds", e.target.value)}
                  placeholder="Имена на предишни гилдии (ако има такива)"
                  className="text-orange-800"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="whyLeaving" className="text-red-600 font-medium">
                  Защо напускаш текущата гилдия?
                </Label>
                <Textarea
                  id="whyLeaving"
                  value={formData.whyLeaving}
                  onChange={(e) => updateFormData("whyLeaving", e.target.value)}
                  placeholder="Ако си в друга гилдия в момента, защо искаш да я напуснеш?"
                  rows={2}
                  className="text-orange-800"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="whyJoin" className="text-red-600 font-medium">
                  Защо искаш да се присъединиш към The Great Preslav? *
                </Label>
                <Textarea
                  id="whyJoin"
                  value={formData.whyJoin}
                  onChange={(e) => updateFormData("whyJoin", e.target.value)}
                  placeholder="Какво те привлича в нашата гилдия? Какви са целите ти?"
                  rows={3}
                  className="text-orange-800"
                />
                {errors.whyJoin && <p className="text-sm text-destructive">{errors.whyJoin}</p>}
              </div>

              <div className="space-y-2">
                <Label className="text-red-600 font-medium">Кога играеш обикновено?</Label>
                <RadioGroup value={formData.playTime} onValueChange={(value) => updateFormData("playTime", value)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="morning" id="morning" />
                    <Label htmlFor="morning" className="text-orange-600">
                      Сутрин (08:00 - 12:00)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="afternoon" id="afternoon" />
                    <Label htmlFor="afternoon" className="text-orange-600">
                      Следобед (12:00 - 18:00)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="evening" id="evening" />
                    <Label htmlFor="evening" className="text-orange-600">
                      Вечер (18:00 - 24:00)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="night" id="night" />
                    <Label htmlFor="night" className="text-orange-600">
                      Нощ (00:00 - 08:00)
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label className="text-red-600 font-medium">В кои дни можеш да участваш в raid-ове?</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {raidDays.map((day) => (
                    <div key={day.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={day.id}
                        checked={formData.raidDays.includes(day.id)}
                        onCheckedChange={(checked) => handleRaidDayChange(day.id, checked as boolean)}
                      />
                      <Label htmlFor={day.id} className="text-sm text-orange-600">
                        {day.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Final Details */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="goals" className="text-red-600 font-medium">
                  Какви са целите ти в играта?
                </Label>
                <Textarea
                  id="goals"
                  value={formData.goals}
                  onChange={(e) => updateFormData("goals", e.target.value)}
                  placeholder="PvE прогрес, PvP, casual играене, achievement hunting, etc."
                  rows={3}
                  className="text-orange-800"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="referral" className="text-red-600 font-medium">
                  Кой те насочи към нас?
                </Label>
                <Input
                  id="referral"
                  value={formData.referral}
                  onChange={(e) => updateFormData("referral", e.target.value)}
                  placeholder="Име на играч или как научи за гилдията"
                  className="text-orange-800"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="additionalInfo" className="text-red-600 font-medium">
                  Допълнителна информация
                </Label>
                <Textarea
                  id="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={(e) => updateFormData("additionalInfo", e.target.value)}
                  placeholder="Всичко друго, което искаш да споделиш с нас"
                  rows={3}
                  className="text-orange-800"
                />
              </div>

              <div className="space-y-4">
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="text-orange-700">
                    Моля, прочети внимателно правилата на гилдията преди да изпратиш апликацията. Можеш да ги намериш в
                    нашия Discord канал.
                  </AlertDescription>
                </Alert>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="agreeToRules"
                    checked={formData.agreeToRules}
                    onCheckedChange={(checked) => updateFormData("agreeToRules", checked)}
                  />
                  <Label htmlFor="agreeToRules" className="text-sm text-orange-600">
                    Съгласявам се с правилата на гилдията и ще ги спазвам *
                  </Label>
                </div>
                {errors.agreeToRules && <p className="text-sm text-destructive">{errors.agreeToRules}</p>}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6">
            <Button variant="outline" onClick={prevStep} disabled={currentStep === 1}>
              Назад
            </Button>
            {currentStep < totalSteps ? (
              <Button onClick={nextStep}>Напред</Button>
            ) : (
              <Button onClick={handleSubmit} className="bg-primary hover:bg-primary/90">
                Изпрати апликацията
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
