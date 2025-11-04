"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Download } from "lucide-react"

export default function ReportsPage() {
  const incomeExpenseData = [
    { month: "Jul", income: 500000, expenses: 200000 },
    { month: "Aug", income: 550000, expenses: 220000 },
    { month: "Sep", income: 580000, expenses: 250000 },
    { month: "Oct", income: 620000, expenses: 280000 },
    { month: "Nov", income: 700000, expenses: 300000 },
    { month: "Dec", income: 750000, expenses: 350000 },
  ]

  const expenseCategoryData = [
    { name: "Food", value: 120000 },
    { name: "Rent", value: 150000 },
    { name: "Utilities", value: 45000 },
    { name: "Transport", value: 30000 },
    { name: "Entertainment", value: 25000 },
  ]

  const savingsData = [
    { month: "Jul", savings: 300000 },
    { month: "Aug", savings: 330000 },
    { month: "Sep", savings: 330000 },
    { month: "Oct", savings: 340000 },
    { month: "Nov", savings: 400000 },
    { month: "Dec", savings: 400000 },
  ]

  const topCategories = [
    { category: "Rent", amount: 150000 },
    { category: "Food", amount: 120000 },
    { category: "Utilities", amount: 45000 },
    { category: "Transport", amount: 30000 },
    { category: "Entertainment", amount: 25000 },
  ]

  const COLORS = ["#0046AD", "#0096FF", "#34D399", "#FBBF24", "#F87171"]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports</h1>
          <p className="text-muted-foreground mt-1">Analyze your spending patterns and financial trends</p>
        </div>
        <Button className="gap-2">
          <Download size={16} />
          Export Report
        </Button>
      </div>

      {/* Date Range Selector */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="text-sm font-medium text-foreground mb-2 block">Date Range</label>
              <Select defaultValue="yearly">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">This Month</SelectItem>
                  <SelectItem value="quarterly">This Quarter</SelectItem>
                  <SelectItem value="yearly">This Year</SelectItem>
                  <SelectItem value="custom">Custom Date Range</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Analytics Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Highest Spending Category</p>
              <p className="text-2xl font-bold text-foreground">Rent</p>
              <p className="text-sm text-green-600 dark:text-green-400 mt-2">150,000 this month</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Average Monthly Income</p>
              <p className="text-2xl font-bold text-foreground">620,000</p>
              <p className="text-sm text-blue-600 dark:text-blue-400 mt-2">Up 5% from last month</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Net Worth Growth</p>
              <p className="text-2xl font-bold text-foreground">+12.5%</p>
              <p className="text-sm text-green-600 dark:text-green-400 mt-2">Strong growth this year</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Spending vs Income Ratio</p>
              <p className="text-2xl font-bold text-foreground">45%</p>
              <p className="text-sm text-green-600 dark:text-green-400 mt-2">Good savings rate</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Income vs Expenses */}
        <Card>
          <CardHeader>
            <CardTitle>Income vs Expenses</CardTitle>
            <CardDescription>Monthly comparison for the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={incomeExpenseData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="income" fill="#0046AD" name="Income" />
                <Bar dataKey="expenses" fill="#F87171" name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Spending Category Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Spending by Category</CardTitle>
            <CardDescription>Current month breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expenseCategoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ₦${value.toLocaleString()}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {expenseCategoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `₦${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Savings Over Time */}
      <Card>
        <CardHeader>
          <CardTitle>Savings Over Time</CardTitle>
          <CardDescription>Your savings progress for the last 6 months</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={savingsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `₦${value.toLocaleString()}`} />
              <Legend />
              <Line
                type="monotone"
                dataKey="savings"
                stroke="#0096FF"
                name="Savings"
                strokeWidth={2}
                dot={{ fill: "#0046AD" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top 5 Expense Categories */}
      <Card>
        <CardHeader>
          <CardTitle>Top 5 Expense Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topCategories} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="category" type="category" />
              <Tooltip formatter={(value) => `₦${value.toLocaleString()}`} />
              <Bar dataKey="amount" fill="#0096FF" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Insights Section */}
      <Card className="border-l-4 border-l-blue-500">
        <CardHeader>
          <CardTitle>Insights & Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <span className="text-green-600 dark:text-green-400 font-bold">✓</span>
              <span className="text-foreground">
                Your dining expenses increased by 20% this month. Consider meal planning to reduce food costs.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-green-600 dark:text-green-400 font-bold">✓</span>
              <span className="text-foreground">You saved 12% more than last month! Keep up the great work.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-yellow-600 dark:text-yellow-400 font-bold">!</span>
              <span className="text-foreground">
                Your utility expenses are trending upward. Review usage patterns to find savings.
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
