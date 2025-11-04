"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export default function PricingSection() {
  const plans = [
    {
      name: "Monthly",
      price: 9,
      period: "per month",
      description: "Perfect for getting started",
      features: [
        "Up to 5 financial accounts",
        "Basic analytics & charts",
        "Monthly reports",
        "Email support",
        "30-day data history",
      ],
      highlighted: false,
    },
    {
      name: "6-Month Plan",
      price: 45,
      period: "every 6 months",
      description: "Best value for regular users",
      features: [
        "Unlimited financial accounts",
        "Advanced analytics & insights",
        "Weekly reports",
        "Priority email support",
        "1-year data history",
        "Budget planning tools",
        "Custom categories",
      ],
      highlighted: true,
    },
    {
      name: "Yearly",
      price: 79,
      period: "per year",
      description: "Maximum savings",
      features: [
        "Unlimited financial accounts",
        "Advanced analytics & insights",
        "Real-time alerts",
        "24/7 phone & email support",
        "Unlimited data history",
        "Budget planning tools",
        "Investment tracking",
        "API access",
      ],
      highlighted: false,
    },
  ]

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Simple, Transparent Pricing</h2>
          <p className="text-lg text-foreground/60">Choose the plan that works best for you</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`p-8 flex flex-col h-full transition-all ${
                plan.highlighted ? "ring-2 ring-primary shadow-2xl scale-105" : "hover:shadow-lg"
              }`}
            >
              {plan.highlighted && (
                <div className="mb-4 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full w-fit">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
              <p className="text-sm text-foreground/60 mb-6">{plan.description}</p>

              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">${plan.price}</span>
                <span className="text-foreground/60 ml-2">{plan.period}</span>
              </div>

              <Button className="w-full mb-8" variant={plan.highlighted ? "default" : "outline"} asChild>
                <Link href="/signup">Subscribe Now</Link>
              </Button>

              <div className="space-y-4 flex-grow">
                {plan.features.map((feature, featureIdx) => (
                  <div key={featureIdx} className="flex items-center gap-3">
                    <Check size={20} className="text-primary flex-shrink-0" />
                    <span className="text-foreground/80 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
