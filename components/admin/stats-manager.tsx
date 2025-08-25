"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Save, Users, Trophy, Sword, MessageCircle } from "lucide-react"

interface GuildStats {
  activeMembers: number
  raidAchievements: number
  mythicPlusRuns: number
  discordStatus: string
}

export function StatsManager() {
  const [stats, setStats] = useState<GuildStats>({
    activeMembers: 47,
    raidAchievements: 23,
    mythicPlusRuns: 156,
    discordStatus: "Online",
  })

  const [tempStats, setTempStats] = useState(stats)

  const handleSave = () => {
    setStats(tempStats)
    // Here you would normally save to your backend
    alert("Статистиките са запазени успешно!")
  }

  const handleReset = () => {
    setTempStats(stats)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Управление на статистики</h2>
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

      {/* Current Stats Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Текущи статистики (как се показват на сайта)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <Users className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{stats.activeMembers}</div>
              <p className="text-sm text-muted-foreground">Активни членове</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <Trophy className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-accent">{stats.raidAchievements}</div>
              <p className="text-sm text-muted-foreground">Raid постижения</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <Sword className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{stats.mythicPlusRuns}</div>
              <p className="text-sm text-muted-foreground">Mythic+ runs</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <MessageCircle className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-accent">{stats.discordStatus}</div>
              <p className="text-sm text-muted-foreground">Discord статус</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Edit Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Редактирай статистики</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="activeMembers">Активни членове</Label>
              <Input
                id="activeMembers"
                type="number"
                value={tempStats.activeMembers}
                onChange={(e) =>
                  setTempStats((prev) => ({ ...prev, activeMembers: Number.parseInt(e.target.value) || 0 }))
                }
              />
              <p className="text-xs text-muted-foreground">Броят на активните членове в гилдията</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="raidAchievements">Raid постижения</Label>
              <Input
                id="raidAchievements"
                type="number"
                value={tempStats.raidAchievements}
                onChange={(e) =>
                  setTempStats((prev) => ({ ...prev, raidAchievements: Number.parseInt(e.target.value) || 0 }))
                }
              />
              <p className="text-xs text-muted-foreground">Общ брой raid постижения</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="mythicPlusRuns">Mythic+ runs</Label>
              <Input
                id="mythicPlusRuns"
                type="number"
                value={tempStats.mythicPlusRuns}
                onChange={(e) =>
                  setTempStats((prev) => ({ ...prev, mythicPlusRuns: Number.parseInt(e.target.value) || 0 }))
                }
              />
              <p className="text-xs text-muted-foreground">Общ брой завършени Mythic+ dungeons</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="discordStatus">Discord статус</Label>
              <Input
                id="discordStatus"
                value={tempStats.discordStatus}
                onChange={(e) => setTempStats((prev) => ({ ...prev, discordStatus: e.target.value }))}
                placeholder="Online, Offline, или друг статус"
              />
              <p className="text-xs text-muted-foreground">Статус на Discord сървъра</p>
            </div>
          </div>

          <div className="pt-4 border-t">
            <h3 className="font-medium mb-3">Бързи действия</h3>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setTempStats((prev) => ({ ...prev, activeMembers: prev.activeMembers + 1 }))}
              >
                +1 Член
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setTempStats((prev) => ({ ...prev, raidAchievements: prev.raidAchievements + 1 }))}
              >
                +1 Raid Achievement
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setTempStats((prev) => ({ ...prev, mythicPlusRuns: prev.mythicPlusRuns + 1 }))}
              >
                +1 M+ Run
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
