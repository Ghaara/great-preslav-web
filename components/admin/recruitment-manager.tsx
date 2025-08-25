"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Plus, Edit, Trash2, Save } from "lucide-react"

interface RecruitmentMessage {
  id: string
  message: string
  isActive: boolean
}

const initialMessages: RecruitmentMessage[] = [
  { id: "1", message: "🛡️ Търсим повече танкове за Mythic raids!", isActive: true },
  { id: "2", message: "⚡ Нуждаем се от DPS играчи за нашия core team!", isActive: true },
  { id: "3", message: "💚 Healers са добре дошли в нашата гилдия!", isActive: true },
  { id: "4", message: "🎯 Отворени позиции за всички класове и специализации!", isActive: false },
]

export function RecruitmentManager() {
  const [messages, setMessages] = useState(initialMessages)
  const [isRecruitmentActive, setIsRecruitmentActive] = useState(true)
  const [newMessage, setNewMessage] = useState("")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingText, setEditingText] = useState("")

  const addMessage = () => {
    if (!newMessage.trim()) return

    const message: RecruitmentMessage = {
      id: Date.now().toString(),
      message: newMessage,
      isActive: true,
    }

    setMessages((prev) => [...prev, message])
    setNewMessage("")
  }

  const deleteMessage = (id: string) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id))
  }

  const toggleMessage = (id: string) => {
    setMessages((prev) => prev.map((msg) => (msg.id === id ? { ...msg, isActive: !msg.isActive } : msg)))
  }

  const startEditing = (id: string, currentText: string) => {
    setEditingId(id)
    setEditingText(currentText)
  }

  const saveEdit = () => {
    if (!editingId || !editingText.trim()) return

    setMessages((prev) => prev.map((msg) => (msg.id === editingId ? { ...msg, message: editingText } : msg)))
    setEditingId(null)
    setEditingText("")
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditingText("")
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Управление на recruitment</h2>
        <div className="flex items-center space-x-2">
          <Label htmlFor="recruitment-active">Recruitment активен:</Label>
          <Switch id="recruitment-active" checked={isRecruitmentActive} onCheckedChange={setIsRecruitmentActive} />
        </div>
      </div>

      {/* Global Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Общи настройки</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Recruitment статус</h3>
              <p className="text-sm text-muted-foreground">
                Когато е изключен, recruitment bar-ът няма да се показва на сайта
              </p>
            </div>
            <Switch checked={isRecruitmentActive} onCheckedChange={setIsRecruitmentActive} />
          </div>
        </CardContent>
      </Card>

      {/* Messages Management */}
      <Card>
        <CardHeader>
          <CardTitle>Recruitment съобщения</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Добави ново съобщение</Label>
            <div className="flex space-x-2">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Например: Търсим повече healers!"
                className="flex-1"
              />
              <Button onClick={addMessage}>
                <Plus className="h-4 w-4 mr-2" />
                Добави
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium">Текущи съобщения</h4>
            {messages.map((message) => (
              <div key={message.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                <Switch checked={message.isActive} onCheckedChange={() => toggleMessage(message.id)} />

                <div className="flex-1">
                  {editingId === message.id ? (
                    <div className="flex space-x-2">
                      <Input value={editingText} onChange={(e) => setEditingText(e.target.value)} className="flex-1" />
                      <Button size="sm" onClick={saveEdit}>
                        <Save className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={cancelEdit}>
                        Отказ
                      </Button>
                    </div>
                  ) : (
                    <p className={`${message.isActive ? "text-foreground" : "text-muted-foreground"}`}>
                      {message.message}
                    </p>
                  )}
                </div>

                {editingId !== message.id && (
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" onClick={() => startEditing(message.id, message.message)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => deleteMessage(message.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {messages.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <p>Няма добавени съобщения</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Преглед</CardTitle>
        </CardHeader>
        <CardContent>
          {isRecruitmentActive && messages.some((msg) => msg.isActive) ? (
            <div className="bg-primary text-primary-foreground py-3 px-4 rounded-lg">
              <p className="font-medium">{messages.find((msg) => msg.isActive)?.message || "Няма активни съобщения"}</p>
            </div>
          ) : (
            <div className="bg-muted text-muted-foreground py-3 px-4 rounded-lg">
              <p>Recruitment bar-ът е изключен</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
