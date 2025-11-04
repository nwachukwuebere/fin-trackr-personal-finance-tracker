"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-white font-bold text-sm">FT</span>
            </div>
            <span className="font-bold text-lg text-foreground">FinTrackr</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#about" className="text-foreground/70 hover:text-foreground transition-colors">
              Home
            </Link>
            <Link href="#about" className="text-foreground/70 hover:text-foreground transition-colors">
              About
            </Link>
            <Link href="#pricing" className="text-foreground/70 hover:text-foreground transition-colors">
              Pricing
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/signin">Sign In</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-4">
            <Link href="#about" className="block text-foreground/70 hover:text-foreground">
              Home
            </Link>
            <Link href="#about" className="block text-foreground/70 hover:text-foreground">
              About
            </Link>
            <Link href="#pricing" className="block text-foreground/70 hover:text-foreground">
              Pricing
            </Link>
            <Button variant="outline" className="w-full bg-transparent" asChild>
              <Link href="/signin">Sign In</Link>
            </Button>
            <Button className="w-full" asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
