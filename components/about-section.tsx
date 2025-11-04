"use client"

import { Card } from "@/components/ui/card"
import { BarChart3, PieChart, TrendingUp, Zap } from "lucide-react"

export default function AboutSection() {
  const features = [
    {
      icon: TrendingUp,
      title: "Real-time Analytics",
      description: "Track your income, expenses, and savings with live data visualization",
    },
    {
      icon: PieChart,
      title: "Smart Categorization",
      description: "Automatically categorize spending and identify trends",
    },
    {
      icon: BarChart3,
      title: "Beautiful Charts",
      description: "Understand your finances at a glance with intuitive visualizations",
    },
    {
      icon: Zap,
      title: "Instant Insights",
      description: "Get actionable recommendations to improve your financial health",
    },
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">What Makes FinTrackr Special</h2>
          <p className="text-lg text-foreground/60 text-balance">
            Powerful features designed to give you complete control of your finances
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <Card key={idx} className="p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-foreground/60">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
