"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Save, Upload } from "lucide-react"

export function SiteSettings() {
  const [settings, setSettings] = useState({
    backgroundImage: "/epic-fantasy-medieval-castle-with-dragons-and-warr.png",
    guildDescription: `The Great Preslav е една от най-старите и уважавани български гилдии в World of Warcraft. Основана през 2019 година, ние сме общност от страстни играчи, които споделят любовта си към приключенията в Азерот.

Нашата цел е да създадем приятелска и подкрепяща среда, където всеки член може да се развива и да постига нови върхове заедно с останалите.

Специализираме се в PvE съдържание - от Mythic+ dungeons до най-предизвикателните raid encounters. Организираме редовни guild events, помагаме на новите играчи и винаги сме готови за нови предизвикателства!`,
    discordInvite: "https://discord.gg/greatpreslav",
    contactEmail: "admin@greatpreslav.bg",
  })

  const [tempSettings, setTempSettings] = useState(settings)

  const handleSave = () => {
    setSettings(tempSettings)
    alert("Настройките са запазени успешно!")
  }

  const handleReset = () => {
    setTempSettings(settings)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Настройки на сайта</h2>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleReset}>
            Отмени промените
          </Button>
          <Button onClick={handleSave}>
            <Save className="h-4 w-4 mr-2" />
            Запази
          </Button>
        </div>
      </div>

      {/* Background Image Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Background изображение</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="backgroundImage">URL на изображението</Label>
            <div className="flex space-x-2">
              <Input
                id="backgroundImage"
                value={tempSettings.backgroundImage}
                onChange={(e) => setTempSettings((prev) => ({ ...prev, backgroundImage: e.target.value }))}
                placeholder="/path/to/your/background-image.jpg"
                className="flex-1"
              />
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Качи
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Препоръчителни размери: 1920x1080px или по-големи. Поддържани формати: JPG, PNG, WebP
            </p>
          </div>

          <div className="space-y-2">
            <Label>Преглед на текущото изображение</Label>
            <div className="border rounded-lg overflow-hidden">
              <img
                src={tempSettings.backgroundImage || "/placeholder.svg"}
                alt="Background preview"
                className="w-full h-48 object-cover"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Бързи опции</Label>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setTempSettings((prev) => ({
                    ...prev,
                    backgroundImage: "/epic-fantasy-medieval-castle-with-dragons-and-warr.png",
                  }))
                }
              >
                Замък с дракони
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setTempSettings((prev) => ({
                    ...prev,
                    backgroundImage: "/epic-wow-raid-scene.png",
                  }))
                }
              >
                Raid сцена
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setTempSettings((prev) => ({
                    ...prev,
                    backgroundImage: "/world-of-warcraft-landscape.png",
                  }))
                }
              >
                WoW пейзаж
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Guild Description */}
      <Card>
        <CardHeader>
          <CardTitle>Описание на гилдията</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="guildDescription">Описание (показва се на главната страница)</Label>
            <Textarea
              id="guildDescription"
              value={tempSettings.guildDescription}
              onChange={(e) => setTempSettings((prev) => ({ ...prev, guildDescription: e.target.value }))}
              rows={8}
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground">
              Това описание се показва в hero секцията на главната страница
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle>Контактна информация</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="discordInvite">Discord покана</Label>
              <Input
                id="discordInvite"
                value={tempSettings.discordInvite}
                onChange={(e) => setTempSettings((prev) => ({ ...prev, discordInvite: e.target.value }))}
                placeholder="https://discord.gg/yourserver"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contactEmail">Контактен email</Label>
              <Input
                id="contactEmail"
                type="email"
                value={tempSettings.contactEmail}
                onChange={(e) => setTempSettings((prev) => ({ ...prev, contactEmail: e.target.value }))}
                placeholder="contact@yourguild.com"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Advanced Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Разширени настройки</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h3 className="font-medium">Backup на данните</h3>
                <p className="text-sm text-muted-foreground">Изтегли backup на всички настройки и данни</p>
              </div>
              <Button variant="outline">Изтегли Backup</Button>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h3 className="font-medium">Възстанови данни</h3>
                <p className="text-sm text-muted-foreground">Качи backup файл за възстановяване</p>
              </div>
              <Button variant="outline">Качи Backup</Button>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg border-destructive/20">
              <div>
                <h3 className="font-medium text-destructive">Изчисти кеша</h3>
                <p className="text-sm text-muted-foreground">Изчисти кеша на сайта (може да отнеме време)</p>
              </div>
              <Button variant="destructive">Изчисти кеша</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
