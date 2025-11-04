"use client"
import { useState } from "react"
import DashboardHeader from "@/components/dashboard-header"
import MetricCards from "@/components/metric-cards"
import ChartsSection from "@/components/charts-section"
import TransactionsTable from "@/components/transactions-table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, Plus, TrendingUp, FileUp } from "lucide-react"

export default function DashboardPage() {
  const [showAddModal, setShowAddModal] = useState(false)

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto p-6 space-y-6">
        <MetricCards />

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button onClick={() => setShowAddModal(true)} className="w-full gap-2 justify-start">
                <Plus size={16} />
                Add Transaction
              </Button>
              <Button variant="outline" className="w-full gap-2 justify-start bg-transparent">
                <FileUp size={16} />
                Upload Data
              </Button>
              <Button variant="outline" className="w-full gap-2 justify-start bg-transparent">
                <TrendingUp size={16} />
                View Reports
              </Button>
            </CardContent>
          </Card>

          {/* Alert Box */}
          <Card className="lg:col-span-2 border-l-4 border-l-yellow-500">
            <CardContent className="pt-6">
              <div className="flex gap-3">
                <AlertCircle className="text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="font-semibold text-foreground">Budget Alert</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    You've exceeded your Food budget by ₦5,000. Consider reducing dining expenses this month.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-3 gap-6">
          <ChartsSection />
        </div>

        {/* Spending Goal Tracker */}
        <Card>
          <CardHeader>
            <CardTitle>Savings Goal Progress</CardTitle>
            <CardDescription>Your emergency fund savings tracker</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">Emergency Fund</span>
                  <span className="text-sm font-semibold text-foreground">45% Complete</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div className="bg-blue-600 dark:bg-blue-400 h-3 rounded-full" style={{ width: "45%" }}></div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Saved: ₦450,000 / Target: ₦1,000,000</p>
              </div>
              <Button variant="outline" className="w-full bg-transparent">
                View All Goals
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <TransactionsTable />
      </div>

      {/* Add Transaction Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Add Transaction</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">Quick add modal for transactions</p>
                <Button onClick={() => setShowAddModal(false)} variant="outline" className="w-full">
                  Close
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
