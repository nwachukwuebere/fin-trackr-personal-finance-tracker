"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"
import { Plus, Trash2, Award, Target } from "lucide-react"

export default function GoalsPage() {
  const [showGoalModal, setShowGoalModal] = useState(false)
  const [goals, setGoals] = useState([
    {
      id: 1,
      name: "Emergency Fund",
      target: 1000000,
      saved: 450000,
      deadline: "2024-12-31",
      type: "Savings",
      progress: 45,
    },
    { id: 2, name: "Vacation", target: 500000, saved: 350000, deadline: "2024-08-31", type: "Savings", progress: 70 },
    {
      id: 3,
      name: "Pay Off Credit Card",
      target: 200000,
      saved: 100000,
      deadline: "2024-06-30",
      type: "Debt Payoff",
      progress: 50,
    },
  ])

  const [budgets, setBudgets] = useState([
    { id: 1, category: "Food", limit: 150000, spent: 85000, progress: 56 },
    { id: 2, category: "Transport", limit: 80000, spent: 60000, progress: 75 },
    { id: 3, category: "Entertainment", limit: 100000, spent: 120000, progress: 120, exceeded: true },
    { id: 4, category: "Utilities", limit: 50000, spent: 45000, progress: 90 },
  ])

  const totalAllocated = budgets.reduce((sum, b) => sum + b.limit, 0)
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0)
  const remaining = totalAllocated - totalSpent
  const budgetChartData = [
    { name: "Spent", value: totalSpent },
    { name: "Remaining", value: remaining > 0 ? remaining : 0 },
  ]

  const handleDeleteGoal = (id: number) => {
    setGoals(goals.filter((g) => g.id !== id))
  }

  const handleDeleteBudget = (id: number) => {
    setBudgets(budgets.filter((b) => b.id !== id))
  }

  const totalGoalAmount = goals.reduce((sum, g) => sum + g.target, 0)
  const totalSavedAmount = goals.reduce((sum, g) => sum + g.saved, 0)
  const achievements = goals.filter((g) => g.progress === 100)

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Goals & Budgets</h1>
          <p className="text-muted-foreground mt-1">Set and track your financial targets</p>
        </div>
        <Button onClick={() => setShowGoalModal(true)} className="gap-2">
          <Plus size={16} />
          Add Goal
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Total Goals</p>
              <p className="text-2xl font-bold text-foreground">{goals.length}</p>
              <p className="text-sm text-blue-600 dark:text-blue-400 mt-2">
                Target: ₦{(totalGoalAmount / 1000000).toFixed(1)}M
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Total Saved</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                ₦{(totalSavedAmount / 1000000).toFixed(1)}M
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                {Math.round((totalSavedAmount / totalGoalAmount) * 100)}% complete
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Completed Goals</p>
              <p className="text-2xl font-bold text-foreground">{achievements.length}</p>
              <p className="text-sm text-green-600 dark:text-green-400 mt-2">Keep achieving!</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Goals Section */}
      <Card>
        <CardHeader>
          <CardTitle>Your Goals</CardTitle>
          <CardDescription>Track progress towards your financial targets</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {goals.map((goal) => (
            <div key={goal.id} className="border border-border rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Target size={16} className="text-blue-600 dark:text-blue-400" />
                    <h3 className="font-semibold text-foreground">{goal.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {goal.type} • Deadline: {new Date(goal.deadline).toLocaleDateString()}
                  </p>
                </div>
                <button
                  onClick={() => handleDeleteGoal(goal.id)}
                  className="text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-foreground">Saved: ₦{goal.saved.toLocaleString()}</span>
                  <span className="text-sm font-semibold text-foreground">{goal.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-600 dark:bg-blue-400 h-2 rounded-full transition-all"
                    style={{ width: `${goal.progress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Target: ₦{goal.target.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Budgets Section */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Budgets</CardTitle>
          <CardDescription>Track your spending against budgets by category</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Budget Overview Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-foreground mb-4">Budget Distribution</h4>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={budgetChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    <Cell fill="#0096FF" />
                    <Cell fill="#E5E7EB" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="text-center mt-4">
                <p className="text-sm text-muted-foreground">Total Budget</p>
                <p className="text-2xl font-bold text-foreground">₦{totalAllocated.toLocaleString()}</p>
                <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                  Remaining: ₦{Math.max(0, remaining).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Budget List */}
            <div className="space-y-3">
              {budgets.map((budget) => (
                <div key={budget.id} className="border border-border rounded-lg p-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-foreground">{budget.category}</span>
                    <span
                      className={`text-sm font-semibold ${budget.exceeded ? "text-red-600 dark:text-red-400" : "text-green-600 dark:text-green-400"}`}
                    >
                      {budget.progress}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
                    <div
                      className={`h-2 rounded-full transition-all ${budget.exceeded ? "bg-red-500" : "bg-green-500"}`}
                      style={{ width: `${Math.min(budget.progress, 100)}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Spent: ₦{budget.spent.toLocaleString()}</span>
                    <span>Limit: ₦{budget.limit.toLocaleString()}</span>
                  </div>
                  {budget.exceeded && (
                    <p className="text-xs text-red-600 dark:text-red-400 mt-2">
                      Exceeded by ₦{(budget.spent - budget.limit).toLocaleString()}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Add Budget Button */}
          <Button variant="outline" className="w-full gap-2 bg-transparent">
            <Plus size={16} />
            Add Budget Category
          </Button>
        </CardContent>
      </Card>

      {/* Achievements Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award size={20} className="text-yellow-500" />
            Achievements
          </CardTitle>
          <CardDescription>Celebrate your financial wins</CardDescription>
        </CardHeader>
        <CardContent>
          {achievements.length > 0 ? (
            <div className="flex flex-wrap gap-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="flex items-center gap-2 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 px-4 py-3 rounded-lg"
                >
                  <Award size={20} className="text-yellow-500" />
                  <div>
                    <p className="font-medium text-foreground">Goal Completed!</p>
                    <p className="text-sm text-muted-foreground">{achievement.name}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">Keep saving to unlock achievements!</p>
          )}
        </CardContent>
      </Card>

      {/* Add Goal Modal */}
      {showGoalModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Set New Goal</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Goal Name</label>
                  <Input placeholder="e.g., Emergency Fund" required />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Target Amount</label>
                  <Input type="number" placeholder="0" required />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Deadline</label>
                  <Input type="date" required />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Goal Type</label>
                  <Select defaultValue="Savings">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Savings">Savings</SelectItem>
                      <SelectItem value="Debt Payoff">Debt Payoff</SelectItem>
                      <SelectItem value="Expense Limit">Expense Limit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button onClick={() => setShowGoalModal(false)} variant="outline" className="flex-1">
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1">
                    Create Goal
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
