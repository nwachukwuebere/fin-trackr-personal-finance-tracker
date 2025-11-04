"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, Download, CheckCircle, AlertCircle } from "lucide-react"

export default function UploadPage() {
  const [files, setFiles] = useState<File[]>([])
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "success" | "error">("idle")
  const fileInputRef = useRef<HTMLInputElement>(null)
  const dragRef = useRef<HTMLDivElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    dragRef.current?.classList.add("bg-blue-50", "border-blue-400")
  }

  const handleDragLeave = () => {
    dragRef.current?.classList.remove("bg-blue-50", "border-blue-400")
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    dragRef.current?.classList.remove("bg-blue-50", "border-blue-400")

    const droppedFiles = Array.from(e.dataTransfer.files)

    if (droppedFiles.length > 0) {
      setFiles((prev) => [...prev, ...droppedFiles])
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles((prev) => [...prev, ...Array.from(e.target.files || [])])
    }
  }

  const handleUpload = async () => {
    if (files.length === 0) return

    setUploadStatus("uploading")
    // Simulate upload
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setUploadStatus("success")
    setTimeout(() => setUploadStatus("idle"), 3000)
  }

  const handleDownloadTemplate = () => {
    // Create a sample Excel template
    const templateContent = `Gross Pay,Rent,Food,Transport,Utilities,Entertainment,Savings
5000,2000,500,200,150,300,850
4500,2000,450,150,150,250,1500
5200,2000,600,220,150,350,880`

    const element = document.createElement("a")
    element.setAttribute("href", "data:text/csv;charset=utf-8," + encodeURIComponent(templateContent))
    element.setAttribute("download", "fintrackr_template.csv")
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Upload Financial Data</h1>
        <p className="text-foreground/60">Import your financial data from Excel to update your dashboard</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Upload Area */}
        <div className="lg:col-span-2 space-y-6">
          <Card
            ref={dragRef}
            className="border-2 border-dashed border-border p-12 text-center cursor-pointer hover:border-primary transition-colors"
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleFileSelect}
              className="hidden"
              multiple
            />

            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Upload className="text-primary" size={32} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Drag and drop your Excel file</h3>
                <p className="text-foreground/60 mb-4">or click to browse</p>
                <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                  Choose File
                </Button>
              </div>
            </div>
          </Card>

          {/* File List */}
          {files.length > 0 && (
            <Card className="p-6">
              <h3 className="font-semibold text-foreground mb-4">Selected Files</h3>
              <div className="space-y-2">
                {files.map((file, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <span className="text-foreground">{file.name}</span>
                    <button
                      onClick={() => setFiles(files.filter((_, i) => i !== idx))}
                      className="text-red-500 hover:text-red-700"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              <Button className="w-full mt-6" onClick={handleUpload} disabled={uploadStatus !== "idle"}>
                {uploadStatus === "uploading" ? "Uploading..." : "Upload Files"}
              </Button>
            </Card>
          )}

          {/* Status Messages */}
          {uploadStatus === "success" && (
            <Card className="p-4 bg-green-50 border-green-200 flex items-center gap-3">
              <CheckCircle className="text-green-600" size={24} />
              <div>
                <p className="font-semibold text-green-900">Upload successful!</p>
                <p className="text-sm text-green-800">Your dashboard has been updated with the new data.</p>
              </div>
            </Card>
          )}

          {uploadStatus === "error" && (
            <Card className="p-4 bg-red-50 border-red-200 flex items-center gap-3">
              <AlertCircle className="text-red-600" size={24} />
              <div>
                <p className="font-semibold text-red-900">Upload failed</p>
                <p className="text-sm text-red-800">Please check your file and try again.</p>
              </div>
            </Card>
          )}
        </div>

        {/* Template Info */}
        <Card className="p-6 bg-blue-50 border-blue-200">
          <h3 className="font-semibold text-foreground mb-4">Getting Started</h3>
          <div className="space-y-4 text-sm text-foreground/70">
            <p>
              <span className="font-semibold text-foreground">Step 1:</span> Download the template to see the required
              format
            </p>
            <p>
              <span className="font-semibold text-foreground">Step 2:</span> Fill in your financial data
            </p>
            <p>
              <span className="font-semibold text-foreground">Step 3:</span> Upload the file to update your dashboard
            </p>
            <Button variant="outline" className="w-full gap-2 mt-6 bg-transparent" onClick={handleDownloadTemplate}>
              <Download size={20} />
              Download Template
            </Button>
          </div>

          <div className="mt-6 p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-foreground mb-3 text-xs">Example Format:</h4>
            <div className="text-xs space-y-1 font-mono text-foreground/60">
              <p>Gross Pay | Rent | Food</p>
              <p>5000 | 2000 | 500</p>
              <p>4500 | 2000 | 450</p>
              <p>5200 | 2000 | 600</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
