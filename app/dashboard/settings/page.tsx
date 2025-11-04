"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bell, Moon, Lock, Shield, Zap, Trash2, Sun } from "lucide-react"

export default function SettingsPage() {
  const [isDarkMode, setIsDarkMode] = useState(false)

  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    darkMode: false,
    twoFactorAuth: false,
    dataBackup: true,
    apiAccess: false,
  })

  useEffect(() => {
    const savedDarkMode = localStorage.getItem("fintrackr_dark_mode") === "true"
    setIsDarkMode(savedDarkMode)
    setSettings((prev) => ({
      ...prev,
      darkMode: savedDarkMode,
    }))

    // Apply dark mode to document
    if (savedDarkMode) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))

    if (key === "darkMode") {
      const newDarkMode = !settings.darkMode
      setIsDarkMode(newDarkMode)
      localStorage.setItem("fintrackr_dark_mode", newDarkMode.toString())

      if (newDarkMode) {
        document.documentElement.classList.add("dark")
      } else {
        document.documentElement.classList.remove("dark")
      }
    }
  }

  const settingGroups = [
    {
      title: "Notifications",
      description: "Control how and when you receive notifications",
      settings: [
        {
          key: "emailNotifications",
          label: "Email Notifications",
          description: "Receive important updates via email",
          icon: Bell,
        },
        {
          key: "pushNotifications",
          label: "Push Notifications",
          description: "Get alerts on your mobile device",
          icon: Bell,
        },
      ],
    },
    {
      title: "Privacy & Security",
      description: "Manage your privacy and security settings",
      settings: [
        {
          key: "twoFactorAuth",
          label: "Two-Factor Authentication",
          description: "Add an extra layer of security to your account",
          icon: Shield,
        },
        {
          key: "dataBackup",
          label: "Automatic Data Backup",
          description: "Automatically backup your financial data",
          icon: Lock,
        },
      ],
    },
    {
      title: "Advanced",
      description: "Advanced settings and integrations",
      settings: [
        {
          key: "darkMode",
          label: "Dark Mode",
          description: "Enable dark theme for better visibility",
          icon: isDarkMode ? Sun : Moon,
        },
        {
          key: "apiAccess",
          label: "API Access",
          description: "Enable API access for integrations",
          icon: Zap,
        },
      ],
    },
  ]

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
        <p className="text-foreground/60">Manage your preferences and account settings</p>
      </div>

      {/* Settings Groups */}
      <div className="space-y-6">
        {settingGroups.map((group, groupIdx) => (
          <Card key={groupIdx} className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-2">{group.title}</h2>
            <p className="text-foreground/60 mb-6">{group.description}</p>

            <div className="space-y-4">
              {group.settings.map((setting) => {
                const Icon = setting.icon
                const isEnabled = settings[setting.key as keyof typeof settings]

                return (
                  <div
                    key={setting.key}
                    className="flex items-center justify-between p-4 hover:bg-muted rounded-lg transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mt-1">
                        <Icon className="text-primary" size={20} />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{setting.label}</p>
                        <p className="text-sm text-foreground/60">{setting.description}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleSetting(setting.key as keyof typeof settings)}
                      className={`
                        relative w-14 h-8 rounded-full transition-colors
                        ${isEnabled ? "bg-primary" : "bg-muted"}
                      `}
                    >
                      <div
                        className={`
                          absolute top-1 left-1 w-6 h-6 bg-white rounded-full
                          transition-transform duration-300
                          ${isEnabled ? "translate-x-6" : "translate-x-0"}
                        `}
                      ></div>
                    </button>
                  </div>
                )
              })}
            </div>
          </Card>
        ))}
      </div>

      {/* Danger Zone */}
      <Card className="p-6 border-red-200 bg-red-50">
        <h2 className="text-xl font-bold text-red-900 mb-2">Danger Zone</h2>
        <p className="text-red-800 mb-6">Irreversible and destructive actions</p>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-white rounded-lg">
            <div>
              <p className="font-medium text-foreground">Delete Account</p>
              <p className="text-sm text-foreground/60">Permanently delete your account and all data</p>
            </div>
            <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 gap-2 bg-transparent">
              <Trash2 size={20} />
              Delete
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 bg-white rounded-lg">
            <div>
              <p className="font-medium text-foreground">Clear All Data</p>
              <p className="text-sm text-foreground/60">Remove all your transactions and financial data</p>
            </div>
            <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 gap-2 bg-transparent">
              <Trash2 size={20} />
              Clear
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
