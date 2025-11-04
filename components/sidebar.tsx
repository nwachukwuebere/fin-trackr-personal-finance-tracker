"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  Wallet,
  BarChart3,
  Target,
  FileText,
  HelpCircle,
  Gem,
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface SidebarProps {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const pathname = usePathname()

  const navItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Transactions",
      href: "/dashboard/transactions",
      icon: Wallet,
    },
    {
      name: "Reports",
      href: "/dashboard/reports",
      icon: BarChart3,
    },
    {
      name: "Goals & Budgets",
      href: "/dashboard/goals",
      icon: Target,
    },
    {
      name: "Upload Data",
      href: "/dashboard/upload",
      icon: FileText,
    },
    {
      name: "Profile",
      href: "/dashboard/profile",
      icon: User,
    },
    {
      name: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
    },
    {
      name: "Pricing",
      href: "/dashboard/pricing",
      icon: Gem,
    },
    {
      name: "Help / Support",
      href: "/dashboard/help",
      icon: HelpCircle,
    },
  ]

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard"
    }
    return pathname.startsWith(href)
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 lg:hidden z-40" onClick={() => setIsOpen(false)}></div>}

      {/* Sidebar */}
      <div
        className={`
        fixed lg:static top-0 left-0 h-screen bg-sidebar border-r border-sidebar-border
        transition-transform duration-300 ease-in-out w-64 z-50
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
      >
        {/* Header */}
        <div className="h-16 border-b border-sidebar-border flex items-center justify-between px-6">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sidebar-primary to-secondary flex items-center justify-center">
              <span className="text-white font-bold text-sm">FT</span>
            </div>
            <span className="font-bold text-foreground">FinTrackr</span>
          </Link>
          <button className="lg:hidden" onClick={() => setIsOpen(false)}>
            <X size={20} className="text-foreground" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                  ${
                    active
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent"
                  }
                `}
              >
                <Icon size={20} />
                <span className="font-medium">{item.name}</span>
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-sidebar-border p-4">
          <Button
            variant="ghost"
            className="w-full justify-start gap-2 text-sidebar-foreground hover:bg-sidebar-accent"
          >
            <LogOut size={20} />
            <span>Sign Out</span>
          </Button>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="fixed bottom-6 right-6 lg:hidden z-30 w-14 h-14 rounded-full bg-primary text-white shadow-lg flex items-center justify-center"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Menu size={24} />
      </button>
    </>
  )
}
