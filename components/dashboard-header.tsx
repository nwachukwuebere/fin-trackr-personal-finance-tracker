"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Bell, Search, LogOut, ChevronDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function DashboardHeader() {
  const router = useRouter()
  const [userName, setUserName] = useState<string>("")
  const [showDropdown, setShowDropdown] = useState(false)

  useEffect(() => {
    const userDataStr = localStorage.getItem("fintrackr_user")
    if (userDataStr) {
      const userData = JSON.parse(userDataStr)
      // Show first name if available, otherwise show email
      const displayName = userData.firstName || userData.email
      setUserName(displayName)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("fintrackr_user")
    router.push("/")
  }

  return (
    <header className="bg-white border-b border-border h-16 flex items-center justify-between px-6 dark:bg-slate-900 dark:border-slate-700">
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-foreground/40" size={20} />
          <Input placeholder="Search transactions..." className="pl-10" />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {userName && (
          <div className="text-sm">
            <p className="text-foreground/60">Welcome back,</p>
            <p className="font-semibold text-foreground">Hey {userName}!</p>
          </div>
        )}
        <Button variant="ghost" size="icon">
          <Bell size={20} />
        </Button>

        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-muted transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary"></div>
            <ChevronDown size={16} />
          </button>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-border rounded-lg shadow-lg z-50 dark:bg-slate-800 dark:border-slate-700">
              <Link
                href="/dashboard/profile"
                className="block px-4 py-2 text-foreground hover:bg-muted rounded-t-lg transition-colors dark:hover:bg-slate-700"
                onClick={() => setShowDropdown(false)}
              >
                Profile
              </Link>
              <Link
                href="/dashboard/settings"
                className="block px-4 py-2 text-foreground hover:bg-muted transition-colors dark:hover:bg-slate-700"
                onClick={() => setShowDropdown(false)}
              >
                Settings
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-foreground hover:bg-muted rounded-b-lg transition-colors flex items-center gap-2 dark:hover:bg-slate-700"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
