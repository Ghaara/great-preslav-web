"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ApplicationsManager } from "@/components/admin/applications-manager"
import { GalleryManager } from "@/components/admin/gallery-manager"
import { RecruitmentManager } from "@/components/admin/recruitment-manager"
import { StatsManager } from "@/components/admin/stats-manager"
import { SiteSettings } from "@/components/admin/site-settings"
import { Users, FileText, ImageIcon, Settings, MessageSquare, BarChart3 } from "lucide-react"

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  // Mock data for overview
  const overviewStats = {
    pendingApplications: 3,
    totalMembers: 47,
    galleryImages: 24,
    activeRecruitment: true,
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Добре дошъл в админ панела</h1>
        <p className="text-muted-foreground">Управлявай съдържанието на guild сайта</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Преглед
          </TabsTrigger>
          <TabsTrigger value="applications" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Апликации
          </TabsTrigger>
          <TabsTrigger value="gallery" className="flex items-center gap-2">
            <ImageIcon className="h-4 w-4" />
            Галерия
          </TabsTrigger>
          <TabsTrigger value="recruitment" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Recruitment
          </TabsTrigger>
          <TabsTrigger value="stats" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Статистики
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Настройки
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Чакащи апликации</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">{overviewStats.pendingApplications}</div>
                <p className="text-xs text-muted-foreground">Нуждаят се от преглед</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Общо членове</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">{overviewStats.totalMembers}</div>
                <p className="text-xs text-muted-foreground">Активни в гилдията</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Снимки в галерията</CardTitle>
                <ImageIcon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">{overviewStats.galleryImages}</div>
                <p className="text-xs text-muted-foreground">Качени снимки</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Recruitment статус</CardTitle>
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-accent">
                  {overviewStats.activeRecruitment ? "Активен" : "Неактивен"}
                </div>
                <p className="text-xs text-muted-foreground">Текущо състояние</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Бързи действия</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button onClick={() => setActiveTab("applications")} className="h-auto p-4 flex flex-col items-start">
                  <FileText className="h-6 w-6 mb-2" />
                  <span className="font-semibold">Прегледай апликации</span>
                  <span className="text-sm opacity-80">3 чакащи за одобрение</span>
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setActiveTab("gallery")}
                  className="h-auto p-4 flex flex-col items-start"
                >
                  <ImageIcon className="h-6 w-6 mb-2" />
                  <span className="font-semibold">Управлявай галерията</span>
                  <span className="text-sm opacity-80">Качи нови снимки</span>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setActiveTab("recruitment")}
                  className="h-auto p-4 flex flex-col items-start"
                >
                  <MessageSquare className="h-6 w-6 mb-2" />
                  <span className="font-semibold">Промени recruitment</span>
                  <span className="text-sm opacity-80">Обнови съобщенията</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="applications">
          <ApplicationsManager />
        </TabsContent>

        <TabsContent value="gallery">
          <GalleryManager />
        </TabsContent>

        <TabsContent value="recruitment">
          <RecruitmentManager />
        </TabsContent>

        <TabsContent value="stats">
          <StatsManager />
        </TabsContent>

        <TabsContent value="settings">
          <SiteSettings />
        </TabsContent>
      </Tabs>
    </div>
  )
}
