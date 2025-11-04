"use client"

import type React from "react"

import Link from "next/link"
import { BarChart3, TrendingUp, PieChart } from "lucide-react"

interface AuthLayoutProps {
  children: React.ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/5 flex">
      {/* Left side - Features */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-secondary text-white flex-col justify-between p-12">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
            <span className="font-bold">FT</span>
          </div>
          <span className="font-bold text-xl">FinTrackr</span>
        </Link>

        <div className="space-y-8">
          <div>
            <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center mb-4">
              <TrendingUp size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Track Income</h3>
            <p className="text-white/70">Monitor all your income sources in one place with real-time updates.</p>
          </div>

          <div>
            <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center mb-4">
              <PieChart size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Analyze Spending</h3>
            <p className="text-white/70">Understand your spending patterns with beautiful visualizations.</p>
          </div>

          <div>
            <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center mb-4">
              <BarChart3 size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Grow Savings</h3>
            <p className="text-white/70">Set goals and watch your wealth grow with actionable insights.</p>
          </div>
        </div>

        <p className="text-white/60 text-sm">&copy; 2025 FinTrackr. All rights reserved.</p>
      </div>

      {/* Right side - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">{children}</div>
    </div>
  )
}
