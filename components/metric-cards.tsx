"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Target, DollarSign } from "lucide-react"

export default function MetricCards() {
  const metrics = [
    {
      title: "Total Income",
      value: "$12,450.00",
      change: "+5.2%",
      icon: TrendingUp,
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      title: "Total Expenses",
      value: "$8,320.50",
      change: "+2.1%",
      icon: TrendingDown,
      color: "text-red-500",
      bgColor: "bg-red-50",
    },
    {
      title: "Monthly Savings",
      value: "$4,129.50",
      change: "+12.5%",
      icon: Target,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      title: "Balance",
      value: "$24,580.75",
      change: "+8.3%",
      icon: DollarSign,
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
  ]

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, idx) => {
        const Icon = metric.icon
        return (
          <Card key={idx} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-foreground/60 mb-1">{metric.title}</p>
                <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                <p className={`text-sm mt-2 ${metric.color}`}>{metric.change} from last month</p>
              </div>
              <div className={`${metric.bgColor} p-3 rounded-lg`}>
                <Icon className={metric.color} size={24} />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
