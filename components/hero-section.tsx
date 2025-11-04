"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowRight, TrendingUp, PieChart, Target } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background gradient decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`space-y-8 ${isLoaded ? "fade-in-up" : "opacity-0"}`}>
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-secondary/10 rounded-full">
                <p className="text-sm font-medium text-secondary">Smart Financial Management</p>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance leading-tight">
                Visualize, Manage & Control Your Money
              </h1>
              <p className="text-lg text-foreground/60 text-balance leading-relaxed">
                FinTrackr helps you understand your finances with beautiful charts, real-time insights, and actionable
                analytics. Take control of your financial future today.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="gap-2">
                <Link href="/signup">
                  Get Started <ArrowRight size={20} />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#pricing">View Pricing</Link>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
              <div>
                <p className="text-2xl font-bold text-primary">50K+</p>
                <p className="text-sm text-foreground/60">Active Users</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">$2B+</p>
                <p className="text-sm text-foreground/60">Tracked</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">99.9%</p>
                <p className="text-sm text-foreground/60">Uptime</p>
              </div>
            </div>
          </div>

          <div className={`relative h-96 ${isLoaded ? "slide-in-left" : "opacity-0"}`}>
            <Card className="absolute inset-0 bg-gradient-to-br from-primary to-secondary/20 border-secondary/30 shadow-2xl overflow-hidden">
              <div className="w-full h-full flex flex-col items-center justify-center p-8 space-y-6">
                <div className="flex gap-6">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 rounded-lg bg-white/10 flex items-center justify-center">
                      <TrendingUp className="text-white" size={32} />
                    </div>
                    <p className="text-xs text-white/70">Income</p>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 rounded-lg bg-white/10 flex items-center justify-center">
                      <PieChart className="text-white" size={32} />
                    </div>
                    <p className="text-xs text-white/70">Expenses</p>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 rounded-lg bg-white/10 flex items-center justify-center">
                      <Target className="text-white" size={32} />
                    </div>
                    <p className="text-xs text-white/70">Savings</p>
                  </div>
                </div>

                <div className="w-full">
                  <div className="h-32 bg-white/10 rounded-lg flex items-end justify-around px-4 py-4">
                    <div className="h-1/3 w-8 bg-white/30 rounded"></div>
                    <div className="h-2/3 w-8 bg-white/50 rounded"></div>
                    <div className="h-1/2 w-8 bg-white/40 rounded"></div>
                    <div className="h-3/4 w-8 bg-white/60 rounded"></div>
                  </div>
                </div>

                <p className="text-white text-center text-sm">Track all your finances in one beautiful dashboard</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
