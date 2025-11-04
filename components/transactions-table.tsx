"use client"

import { Card } from "@/components/ui/card"
import { ArrowUpRight, ArrowDownLeft } from "lucide-react"

export default function TransactionsTable() {
  const transactions = [
    {
      id: 1,
      description: "Salary Deposit",
      category: "Income",
      amount: 5000,
      date: "2024-11-03",
      type: "income",
    },
    {
      id: 2,
      description: "Rent Payment",
      category: "Housing",
      amount: 2000,
      date: "2024-11-02",
      type: "expense",
    },
    {
      id: 3,
      description: "Grocery Shopping",
      category: "Food",
      amount: 125.5,
      date: "2024-11-01",
      type: "expense",
    },
    {
      id: 4,
      description: "Freelance Project",
      category: "Income",
      amount: 1200,
      date: "2024-10-31",
      type: "income",
    },
    {
      id: 5,
      description: "Electricity Bill",
      category: "Utilities",
      amount: 89.99,
      date: "2024-10-30",
      type: "expense",
    },
  ]

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Recent Transactions</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground/70">Description</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground/70">Category</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground/70">Date</th>
              <th className="text-right py-3 px-4 text-sm font-semibold text-foreground/70">Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        transaction.type === "income" ? "bg-green-50" : "bg-red-50"
                      }`}
                    >
                      {transaction.type === "income" ? (
                        <ArrowDownLeft className="text-green-500" size={20} />
                      ) : (
                        <ArrowUpRight className="text-red-500" size={20} />
                      )}
                    </div>
                    <span className="text-foreground font-medium">{transaction.description}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-foreground/60">{transaction.category}</td>
                <td className="py-4 px-4 text-foreground/60">{transaction.date}</td>
                <td
                  className={`py-4 px-4 text-right font-semibold ${
                    transaction.type === "income" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {transaction.type === "income" ? "+" : "-"}${transaction.amount.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
