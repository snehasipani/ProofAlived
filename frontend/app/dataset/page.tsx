"use client"

import { useState, useRef } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Database,
  Upload,
  Loader2,
  Archive,
  CheckCircle,
  FileSpreadsheet,
  HardDrive,
  Rows,
  Columns,
} from "lucide-react"

const datasetFormats = [
  { value: "csv", label: "CSV" },
  { value: "json", label: "JSON" },
  { value: "parquet", label: "Parquet" },
  { value: "hdf5", label: "HDF5" },
  { value: "sqlite", label: "SQLite" },
]

const datasetCategories = [
  { value: "ml", label: "Machine Learning" },
  { value: "nlp", label: "Natural Language" },
  { value: "vision", label: "Computer Vision" },
  { value: "tabular", label: "Tabular Data" },
  { value: "timeseries", label: "Time Series" },
  { value: "other", label: "Other" },
]

interface DatasetMetadata {
  fileName: string
  format: string
  size: string
  rows: number
  columns: number
  features: string[]
}

export default function DatasetArchivePage() {
  const [isDragging, setIsDragging] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [isArchiving, setIsArchiving] = useState(false)
  const [isArchived, setIsArchived] = useState(false)
  const [metadata, setMetadata] = useState<DatasetMetadata | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    license: "",
  })
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    setIsProcessing(true)
    setMetadata(null)
    
    await new Promise((resolve) => setTimeout(resolve, 2000))
    
    setMetadata({
      fileName: file.name,
      format: file.name.split(".").pop()?.toUpperCase() || "Unknown",
      size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      rows: 150000,
      columns: 45,
      features: ["id", "timestamp", "category", "value", "label", "metadata"],
    })
    
    setFormData((prev) => ({
      ...prev,
      name: file.name.replace(/\.[^/.]+$/, ""),
    }))
    
    setIsProcessing(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleArchive = async () => {
    setIsArchiving(true)
    await new Promise((resolve) => setTimeout(resolve, 3000))
    setIsArchiving(false)
    setIsArchived(true)
  }

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <Database className="h-8 w-8 text-chart-3" />
            Dataset Archive
          </h1>
          <p className="text-muted-foreground mt-1">
            Preserve valuable datasets permanently on IPFS
          </p>
        </div>

        {/* Upload Section */}
        <div
          className={`glass-card rounded-xl p-8 border-2 border-dashed transition-all cursor-pointer ${
            isDragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
          }`}
          onDragOver={(e) => {
            e.preventDefault()
            setIsDragging(true)
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleFile(file)
            }}
          />
          
          <div className="text-center space-y-4">
            {isProcessing ? (
              <>
                <div className="mx-auto w-16 h-16 rounded-full bg-chart-3/20 flex items-center justify-center">
                  <FileSpreadsheet className="h-8 w-8 text-chart-3 animate-pulse" />
                </div>
                <div>
                  <p className="text-lg font-medium text-foreground">Processing Dataset...</p>
                  <p className="text-sm text-muted-foreground">
                    Analyzing structure and extracting metadata
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="mx-auto w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                  <Upload className="h-8 w-8 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-lg font-medium text-foreground">
                    Drop your dataset here
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Supports CSV, JSON, Parquet, HDF5, SQLite
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Metadata & Form */}
        {metadata && (
          <div className="glass-card rounded-xl p-6 space-y-6">
            {/* File Info */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-chart-3/20 flex items-center justify-center">
                  <Database className="h-6 w-6 text-chart-3" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{metadata.fileName}</h3>
                  <p className="text-sm text-muted-foreground">{metadata.size}</p>
                </div>
              </div>
              <Badge variant="outline" className="border-chart-3 text-chart-3">
                {metadata.format}
              </Badge>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-secondary rounded-lg p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Rows className="h-4 w-4" />
                  <span className="text-sm">Rows</span>
                </div>
                <p className="text-xl font-bold text-foreground">
                  {metadata.rows.toLocaleString()}
                </p>
              </div>
              <div className="bg-secondary rounded-lg p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Columns className="h-4 w-4" />
                  <span className="text-sm">Columns</span>
                </div>
                <p className="text-xl font-bold text-foreground">{metadata.columns}</p>
              </div>
              <div className="bg-secondary rounded-lg p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <HardDrive className="h-4 w-4" />
                  <span className="text-sm">Size</span>
                </div>
                <p className="text-xl font-bold text-foreground">{metadata.size}</p>
              </div>
            </div>

            {/* Features Preview */}
            <div>
              <p className="text-sm text-muted-foreground mb-2">Detected Features</p>
              <div className="flex flex-wrap gap-2">
                {metadata.features.map((feature) => (
                  <Badge key={feature} variant="secondary">
                    {feature}
                  </Badge>
                ))}
                <Badge variant="outline" className="border-dashed">
                  +{metadata.columns - metadata.features.length} more
                </Badge>
              </div>
            </div>

            {/* Metadata Form */}
            <div className="space-y-4 pt-4 border-t border-border">
              <div className="space-y-2">
                <Label htmlFor="name">Dataset Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-secondary border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the dataset and its intended use..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="bg-secondary border-border"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                  >
                    <SelectTrigger className="bg-secondary border-border">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {datasetCategories.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="license">License</Label>
                  <Input
                    id="license"
                    placeholder="e.g., MIT, CC BY 4.0"
                    value={formData.license}
                    onChange={(e) => setFormData({ ...formData, license: e.target.value })}
                    className="bg-secondary border-border"
                  />
                </div>
              </div>
            </div>

            {/* Archive Button */}
            <Button
              onClick={handleArchive}
              disabled={isArchiving || isArchived}
              className="w-full bg-primary hover:bg-primary/90"
              size="lg"
            >
              {isArchiving ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Archiving Dataset...
                </>
              ) : isArchived ? (
                <>
                  <CheckCircle className="mr-2 h-5 w-5" />
                  Successfully Archived!
                </>
              ) : (
                <>
                  <Archive className="mr-2 h-5 w-5" />
                  Archive Dataset
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </AppShell>
  )
}
