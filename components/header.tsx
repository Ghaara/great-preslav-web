"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, LogIn, LogOut, User } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    const checkAuth = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)

      if (user) {
        const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single()

        setIsAdmin(profile?.role === "admin")
      }
    }

    checkAuth()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setUser(session?.user ?? null)

      if (session?.user) {
        const { data: profile } = await supabase.from("profiles").select("role").eq("id", session.user.id).single()

        setIsAdmin(profile?.role === "admin")
      } else {
        setIsAdmin(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  return (
    <header className="bg-card/95 backdrop-blur-md border-b border-primary/30 sticky top-0 z-50 shadow-lg shadow-primary/10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg shadow-primary/30 overflow-hidden">
              <img src="/guild-logo-new.png" alt="The Great Preslav Logo" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-xl font-bold text-foreground font-serif">The Great Preslav</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Начало
            </Link>
            <Link href="/gallery" className="text-foreground hover:text-primary transition-colors">
              Галерия
            </Link>
            <Link
              href="/application"
              className="fire-effect px-3 py-2 rounded-md font-medium transition-all duration-300 hover:scale-105"
            >
              Апликация
            </Link>
            {user ? (
              <div className="flex items-center space-x-3">
                {isAdmin && (
                  <Link
                    href="/admin/gallery"
                    className="text-foreground hover:text-primary transition-colors flex items-center space-x-1"
                  >
                    <User className="h-4 w-4" />
                    <span>Админ</span>
                  </Link>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="flex items-center space-x-1 bg-transparent"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Изход</span>
                </Button>
              </div>
            ) : (
              <Link href="/auth/login">
                <Button variant="outline" size="sm" className="flex items-center space-x-1 bg-transparent">
                  <LogIn className="h-4 w-4" />
                  <span>Админ Вход</span>
                </Button>
              </Link>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-primary/30 pt-4">
            <div className="flex flex-col space-y-3">
              <Link href="/" className="text-foreground hover:text-primary transition-colors">
                Начало
              </Link>
              <Link href="/gallery" className="text-foreground hover:text-primary transition-colors">
                Галерия
              </Link>
              <Link
                href="/application"
                className="fire-effect px-3 py-2 rounded-md font-medium transition-all duration-300 w-fit"
              >
                Апликация
              </Link>
              {user ? (
                <div className="flex flex-col space-y-2">
                  {isAdmin && (
                    <Link
                      href="/admin/gallery"
                      className="text-foreground hover:text-primary transition-colors flex items-center space-x-1"
                    >
                      <User className="h-4 w-4" />
                      <span>Админ</span>
                    </Link>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                    className="flex items-center space-x-1 w-fit bg-transparent"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Изход</span>
                  </Button>
                </div>
              ) : (
                <Link href="/auth/login">
                  <Button variant="outline" size="sm" className="flex items-center space-x-1 w-fit bg-transparent">
                    <LogIn className="h-4 w-4" />
                    <span>Админ Вход</span>
                  </Button>
                </Link>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
