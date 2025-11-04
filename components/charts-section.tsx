"use client"

import { Card } from "@/components/ui/card"
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const incomeData = [
  { month: "Jan", value: 4000 },
  { month: "Feb", value: 5000 },
  { month: "Mar", value: 4500 },
  { month: "Apr", value: 6000 },
  { month: "May", value: 5500 },
  { month: "Jun", value: 7000 },
]

const expenseData = [
  { category: "Rent", value: 2000 },
  { category: "Food", value: 800 },
  { category: "Transport", value: 500 },
  { category: "Utilities", value: 300 },
  { category: "Entertainment", value: 400 },
]

const categoryColors = ["#1e3a8a", "#3b82f6", "#60a5fa", "#93c5fd", "#dbeafe"]

export default function ChartsSection() {
  return (
    <div className="space-y-6 lg:col-span-3">
      {/* Income Trend */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Income Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={incomeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="value" stroke="#1e3a8a" fill="#dbeafe" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Expense Breakdown */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Expense Breakdown</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={expenseData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ category, value }) => `${category}: $${value}`}
              outerRadius={80}
              fill="#1e3a8a"
              dataKey="value"
            >
              {expenseData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={categoryColors[index % categoryColors.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
