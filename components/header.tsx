"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-card/95 backdrop-blur-md border-b border-primary/30 sticky top-0 z-50 shadow-lg shadow-primary/10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-lg shadow-primary/30">
              <span className="text-primary-foreground font-bold text-lg">GP</span>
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
            <Button variant="default" size="sm">
              Присъедини се
            </Button>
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
              <Button variant="default" size="sm" className="w-fit">
                Присъедини се
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
