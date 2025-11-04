"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Download, Upload, Edit2, Trash2, ChevronLeft, ChevronRight } from "lucide-react"

export default function TransactionsPage() {
  const [showAddModal, setShowAddModal] = useState(false)
  const [filterCategory, setFilterCategory] = useState("all")
  const [filterType, setFilterType] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      date: "2024-01-15",
      description: "Grocery shopping",
      category: "Food",
      type: "Expense",
      amount: "25,000",
      method: "Card",
    },
    {
      id: 2,
      date: "2024-01-14",
      description: "Monthly salary",
      category: "Income",
      type: "Income",
      amount: "500,000",
      method: "Bank Transfer",
    },
    {
      id: 3,
      date: "2024-01-13",
      description: "Electric bill",
      category: "Utilities",
      type: "Expense",
      amount: "8,500",
      method: "Card",
    },
    {
      id: 4,
      date: "2024-01-12",
      description: "Rent payment",
      category: "Rent",
      type: "Expense",
      amount: "150,000",
      method: "Bank Transfer",
    },
    {
      id: 5,
      date: "2024-01-11",
      description: "Freelance project",
      category: "Income",
      type: "Income",
      amount: "75,000",
      method: "Bank Transfer",
    },
  ])

  const filteredTransactions = transactions.filter((t) => {
    const matchCategory = filterCategory === "all" || t.category === filterCategory
    const matchType = filterType === "all" || t.type === filterType
    const matchSearch =
      t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.category.toLowerCase().includes(searchTerm.toLowerCase())
    return matchCategory && matchType && matchSearch
  })

  const itemsPerPage = 10
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage)
  const paginatedTransactions = filteredTransactions.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault()
    setShowAddModal(false)
  }

  const handleDelete = (id: number) => {
    setTransactions(transactions.filter((t) => t.id !== id))
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Transactions</h1>
          <p className="text-muted-foreground mt-1">Manage and view all your financial records</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download size={16} />
            Export
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Upload size={16} />
            Import
          </Button>
          <Button onClick={() => setShowAddModal(true)} className="gap-2">
            <Plus size={16} />
            Add Transaction
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Search</label>
              <Input
                placeholder="Search by description or category..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  setCurrentPage(1)
                }}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Category</label>
              <Select
                value={filterCategory}
                onValueChange={(v) => {
                  setFilterCategory(v)
                  setCurrentPage(1)
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Food">Food</SelectItem>
                  <SelectItem value="Rent">Rent</SelectItem>
                  <SelectItem value="Utilities">Utilities</SelectItem>
                  <SelectItem value="Transport">Transport</SelectItem>
                  <SelectItem value="Income">Income</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Type</label>
              <Select
                value={filterType}
                onValueChange={(v) => {
                  setFilterType(v)
                  setCurrentPage(1)
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Income">Income</SelectItem>
                  <SelectItem value="Expense">Expense</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Date Range</label>
              <Input type="date" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transactions Table */}
      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Description</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Category</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Method</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Amount</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedTransactions.map((t) => (
                  <tr key={t.id} className="border-b border-border hover:bg-accent/50">
                    <td className="py-3 px-4 text-sm text-foreground">{t.date}</td>
                    <td className="py-3 px-4 text-sm text-foreground">{t.description}</td>
                    <td className="py-3 px-4 text-sm text-foreground">{t.category}</td>
                    <td className="py-3 px-4 text-sm">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${t.type === "Income" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100" : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100"}`}
                      >
                        {t.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-foreground">{t.method}</td>
                    <td
                      className={`py-3 px-4 text-sm text-right font-semibold ${t.type === "Income" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}
                    >
                      {t.type === "Income" ? "+" : "-"}
                      {t.amount}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex gap-2 justify-end">
                        <button className="p-2 hover:bg-accent rounded-lg transition-colors">
                          <Edit2 size={16} className="text-foreground" />
                        </button>
                        <button
                          onClick={() => handleDelete(t.id)}
                          className="p-2 hover:bg-accent rounded-lg transition-colors"
                        >
                          <Trash2 size={16} className="text-red-600 dark:text-red-400" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6">
            <p className="text-sm text-muted-foreground">
              Showing {paginatedTransactions.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to{" "}
              {Math.min(currentPage * itemsPerPage, filteredTransactions.length)} of {filteredTransactions.length}{" "}
              transactions
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft size={16} />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add Transaction Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Add Transaction</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddTransaction} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Date</label>
                  <Input type="date" required />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Description</label>
                  <Input placeholder="Enter description" required />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Category</label>
                  <Select defaultValue="Food">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Food">Food</SelectItem>
                      <SelectItem value="Rent">Rent</SelectItem>
                      <SelectItem value="Utilities">Utilities</SelectItem>
                      <SelectItem value="Transport">Transport</SelectItem>
                      <SelectItem value="Income">Income</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Amount</label>
                  <Input type="number" placeholder="0.00" required />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Type</label>
                  <Select defaultValue="Expense">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Income">Income</SelectItem>
                      <SelectItem value="Expense">Expense</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Payment Method</label>
                  <Select defaultValue="Card">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cash">Cash</SelectItem>
                      <SelectItem value="Card">Card</SelectItem>
                      <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Notes</label>
                  <Input placeholder="Add optional notes" />
                </div>
                <div className="flex gap-2 pt-4">
                  <Button onClick={() => setShowAddModal(false)} variant="outline" className="flex-1">
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1">
                    Save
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
