"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, XCircle, Eye, Clock, User, Mail } from "lucide-react"

interface Application {
  id: string
  characterName: string
  realName: string
  email: string
  characterClass: string
  characterLevel: number
  itemLevel: number
  status: "pending" | "approved" | "rejected"
  submittedAt: string
  raidExperience: string
  whyJoin: string
}

const mockApplications: Application[] = [
  {
    id: "1",
    characterName: "Shadowbane",
    realName: "Петър Петров",
    email: "peter@example.com",
    characterClass: "Death Knight",
    characterLevel: 80,
    itemLevel: 465,
    status: "pending",
    submittedAt: "2024-01-20",
    raidExperience: "Имам опит с Heroic raids от предишни expansion-и",
    whyJoin: "Търся активна гилдия за Mythic прогрес",
  },
  {
    id: "2",
    characterName: "Healmaster",
    realName: "Мария Иванова",
    email: "maria@example.com",
    characterClass: "Priest",
    characterLevel: 80,
    itemLevel: 458,
    status: "pending",
    submittedAt: "2024-01-19",
    raidExperience: "Main healer в предишната ми гилдия",
    whyJoin: "Искам да се присъединя към българска общност",
  },
  {
    id: "3",
    characterName: "Tankzilla",
    realName: "Георги Георгиев",
    email: "georgi@example.com",
    characterClass: "Warrior",
    characterLevel: 80,
    itemLevel: 470,
    status: "approved",
    submittedAt: "2024-01-18",
    raidExperience: "Main tank с 5+ години опит",
    whyJoin: "Препоръчан от приятел от гилдията",
  },
]

export function ApplicationsManager() {
  const [applications, setApplications] = useState(mockApplications)
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null)

  const handleStatusChange = (id: string, newStatus: "approved" | "rejected") => {
    setApplications((prev) => prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app)))
  }

  const pendingApplications = applications.filter((app) => app.status === "pending")
  const approvedApplications = applications.filter((app) => app.status === "approved")
  const rejectedApplications = applications.filter((app) => app.status === "rejected")

  const ApplicationCard = ({ application }: { application: Application }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <User className="h-5 w-5 text-muted-foreground" />
            <div>
              <CardTitle className="text-lg">{application.characterName}</CardTitle>
              <p className="text-sm text-muted-foreground">{application.realName}</p>
            </div>
          </div>
          <Badge
            variant={
              application.status === "approved"
                ? "default"
                : application.status === "rejected"
                  ? "destructive"
                  : "secondary"
            }
          >
            {application.status === "pending" && "Чака"}
            {application.status === "approved" && "Одобрена"}
            {application.status === "rejected" && "Отхвърлена"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Клас:</span>
            <p className="font-medium">{application.characterClass}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Ниво:</span>
            <p className="font-medium">{application.characterLevel}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Item Level:</span>
            <p className="font-medium">{application.itemLevel}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Дата:</span>
            <p className="font-medium">{new Date(application.submittedAt).toLocaleDateString("bg-BG")}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div>
            <span className="text-sm text-muted-foreground">Raid опит:</span>
            <p className="text-sm line-clamp-2">{application.raidExperience}</p>
          </div>
          <div>
            <span className="text-sm text-muted-foreground">Защо иска да се присъедини:</span>
            <p className="text-sm line-clamp-2">{application.whyJoin}</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Mail className="h-4 w-4" />
            <span>{application.email}</span>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={() => setSelectedApplication(application)}>
              <Eye className="h-4 w-4 mr-1" />
              Детайли
            </Button>
            {application.status === "pending" && (
              <>
                <Button variant="default" size="sm" onClick={() => handleStatusChange(application.id, "approved")}>
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Одобри
                </Button>
                <Button variant="destructive" size="sm" onClick={() => handleStatusChange(application.id, "rejected")}>
                  <XCircle className="h-4 w-4 mr-1" />
                  Отхвърли
                </Button>
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Управление на апликации</h2>
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{pendingApplications.length} чакащи</span>
          </div>
        </div>
      </div>

      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList>
          <TabsTrigger value="pending" className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Чакащи ({pendingApplications.length})
          </TabsTrigger>
          <TabsTrigger value="approved" className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            Одобрени ({approvedApplications.length})
          </TabsTrigger>
          <TabsTrigger value="rejected" className="flex items-center gap-2">
            <XCircle className="h-4 w-4" />
            Отхвърлени ({rejectedApplications.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {pendingApplications.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Няма чакащи апликации</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {pendingApplications.map((application) => (
                <ApplicationCard key={application.id} application={application} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="approved" className="space-y-4">
          <div className="grid gap-4">
            {approvedApplications.map((application) => (
              <ApplicationCard key={application.id} application={application} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="rejected" className="space-y-4">
          <div className="grid gap-4">
            {rejectedApplications.map((application) => (
              <ApplicationCard key={application.id} application={application} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Application Details Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Детайли за апликацията</span>
                <Button variant="ghost" size="sm" onClick={() => setSelectedApplication(null)}>
                  ✕
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Име на персонажа</label>
                  <p className="font-medium">{selectedApplication.characterName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Истинско име</label>
                  <p className="font-medium">{selectedApplication.realName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Email</label>
                  <p className="font-medium">{selectedApplication.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Клас</label>
                  <p className="font-medium">{selectedApplication.characterClass}</p>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Raid опит</label>
                <p className="mt-1">{selectedApplication.raidExperience}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Защо иска да се присъедини</label>
                <p className="mt-1">{selectedApplication.whyJoin}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
