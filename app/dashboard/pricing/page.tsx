"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly" | "6months">("monthly")

  const plans = [
    {
      name: "Free",
      description: "Perfect for getting started",
      monthlyPrice: 0,
      sixMonthPrice: 0,
      yearlyPrice: 0,
      features: [
        "Basic transaction tracking",
        "Monthly expense reports",
        "Up to 1 category",
        "Manual data entry only",
        "Community support",
      ],
      notIncluded: ["Advanced analytics", "Goal tracking", "Integrations", "Priority support", "Export to PDF/Excel"],
      buttonText: "Currently on Free",
      buttonDisabled: true,
    },
    {
      name: "Pro",
      description: "For regular users",
      monthlyPrice: 4999,
      yearlyPrice: 49990,
      sixMonthPrice: 27000,
      features: [
        "Unlimited transactions",
        "Advanced analytics",
        "Unlimited categories",
        "Manual & bulk upload",
        "Goal & budget tracking",
        "Monthly insights",
        "Email support",
        "Export to CSV & Excel",
      ],
      notIncluded: ["Bank integrations", "Priority support", "Custom reports"],
      buttonText: "Upgrade to Pro",
      popular: true,
    },
    {
      name: "Premium",
      description: "For power users",
      monthlyPrice: 9999,
      yearlyPrice: 99990,
      sixMonthPrice: 54000,
      features: [
        "All Pro features",
        "Bank account integrations",
        "Real-time sync",
        "AI-powered insights",
        "Custom reports",
        "API access",
        "Priority support (24/7)",
        "Advanced security",
        "Team collaboration",
      ],
      notIncluded: [],
      buttonText: "Upgrade to Premium",
    },
  ]

  const getPrice = (plan: any) => {
    if (billingPeriod === "monthly") return plan.monthlyPrice
    if (billingPeriod === "yearly") return plan.yearlyPrice
    return plan.sixMonthPrice
  }

  const getSavings = (plan: any) => {
    if (billingPeriod === "yearly") {
      return Math.round(((plan.monthlyPrice * 12 - plan.yearlyPrice) / (plan.monthlyPrice * 12)) * 100)
    }
    if (billingPeriod === "6months") {
      return Math.round(((plan.monthlyPrice * 6 - plan.sixMonthPrice) / (plan.monthlyPrice * 6)) * 100)
    }
    return 0
  }

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground">Simple, Transparent Pricing</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Choose the plan that works best for you. Upgrade or downgrade anytime with no hidden fees.
        </p>
      </div>

      {/* Billing Toggle */}
      <div className="flex justify-center">
        <div className="inline-flex rounded-lg border border-border bg-muted p-1">
          <button
            onClick={() => setBillingPeriod("monthly")}
            className={`px-4 py-2 rounded font-medium transition-colors ${
              billingPeriod === "monthly"
                ? "bg-white dark:bg-slate-900 text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingPeriod("6months")}
            className={`px-4 py-2 rounded font-medium transition-colors ${
              billingPeriod === "6months"
                ? "bg-white dark:bg-slate-900 text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            6 Months
          </button>
          <button
            onClick={() => setBillingPeriod("yearly")}
            className={`px-4 py-2 rounded font-medium transition-colors relative ${
              billingPeriod === "yearly"
                ? "bg-white dark:bg-slate-900 text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Yearly
            <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded whitespace-nowrap">
              Save 17%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <Card
            key={index}
            className={`relative transition-all ${plan.popular ? "md:scale-105 border-primary shadow-lg" : ""}`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-white text-sm font-bold px-4 py-1 rounded-full">Most Popular</span>
              </div>
            )}

            <CardHeader>
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
              <div className="mt-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-foreground">₦{getPrice(plan).toLocaleString()}</span>
                  <span className="text-muted-foreground">
                    {billingPeriod === "monthly" ? "/month" : billingPeriod === "6months" ? "/6 months" : "/year"}
                  </span>
                </div>
                {getSavings(plan) > 0 && (
                  <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                    Save {getSavings(plan)}% compared to monthly
                  </p>
                )}
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              <Button className="w-full" disabled={plan.buttonDisabled}>
                {plan.buttonText}
              </Button>

              <div className="space-y-3">
                <p className="text-sm font-semibold text-foreground">Includes:</p>
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check size={16} className="text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}

                {plan.notIncluded.length > 0 && (
                  <>
                    <p className="text-sm font-semibold text-foreground mt-4">Not included:</p>
                    {plan.notIncluded.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3 opacity-50">
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Feature Comparison */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Feature Comparison</h2>
        <Card>
          <CardContent className="pt-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Feature</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Free</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Pro</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Premium</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <td className="py-3 px-4 text-foreground">Transactions</td>
                    <td className="text-center py-3 px-4">Limited</td>
                    <td className="text-center py-3 px-4">Unlimited</td>
                    <td className="text-center py-3 px-4">Unlimited</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-3 px-4 text-foreground">Analytics</td>
                    <td className="text-center py-3 px-4">-</td>
                    <td className="text-center py-3 px-4">
                      <Check size={16} className="inline text-green-600" />
                    </td>
                    <td className="text-center py-3 px-4">
                      <Check size={16} className="inline text-green-600" />
                    </td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-3 px-4 text-foreground">Goal Tracking</td>
                    <td className="text-center py-3 px-4">-</td>
                    <td className="text-center py-3 px-4">
                      <Check size={16} className="inline text-green-600" />
                    </td>
                    <td className="text-center py-3 px-4">
                      <Check size={16} className="inline text-green-600" />
                    </td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-3 px-4 text-foreground">Bank Integrations</td>
                    <td className="text-center py-3 px-4">-</td>
                    <td className="text-center py-3 px-4">-</td>
                    <td className="text-center py-3 px-4">
                      <Check size={16} className="inline text-green-600" />
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-foreground">Priority Support</td>
                    <td className="text-center py-3 px-4">-</td>
                    <td className="text-center py-3 px-4">-</td>
                    <td className="text-center py-3 px-4">
                      <Check size={16} className="inline text-green-600" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* FAQ */}
      <div className="max-w-2xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold text-foreground text-center mb-6">Frequently Asked Questions</h2>
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div>
              <h4 className="font-semibold text-foreground mb-2">Can I upgrade or downgrade anytime?</h4>
              <p className="text-sm text-muted-foreground">
                Yes! Change your plan anytime. Upgrades take effect immediately, and downgrades start on your next
                billing cycle.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">Is there a free trial?</h4>
              <p className="text-sm text-muted-foreground">
                Yes, the Free plan is always available with core features. Start for free and upgrade whenever you're
                ready.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">Do you offer refunds?</h4>
              <p className="text-sm text-muted-foreground">
                We offer a 30-day money-back guarantee. If you're not satisfied, contact our support team.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
