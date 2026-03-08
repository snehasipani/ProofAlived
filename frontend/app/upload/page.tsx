"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Upload, Github, Globe, FileText, Database, Loader2, CheckCircle } from "lucide-react"

const contentTypes = [
  { value: "github", label: "GitHub Repository", icon: Github },
  { value: "website", label: "Website", icon: Globe },
  { value: "research", label: "Research Paper", icon: FileText },
  { value: "dataset", label: "Dataset", icon: Database },
]

const importanceLevels = [
  { value: "low", label: "Low", description: "General interest content" },
  { value: "medium", label: "Medium", description: "Valuable reference material" },
  { value: "high", label: "High", description: "Critical knowledge asset" },
  { value: "critical", label: "Critical", description: "Must be preserved at all costs" },
]

export default function UploadPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    contentType: "",
    url: "",
    description: "",
    importance: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSuccess(true)
    
    setTimeout(() => {
      setIsSuccess(false)
      setFormData({
        title: "",
        contentType: "",
        url: "",
        description: "",
        importance: "",
      })
    }, 3000)
  }

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Upload Content</h1>
          <p className="text-muted-foreground mt-1">
            Preserve important knowledge on IPFS and blockchain
          </p>
        </div>

        <form onSubmit={handleSubmit} className="glass-card rounded-xl p-6 space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="Enter a descriptive title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="bg-secondary border-border"
              required
            />
          </div>

          {/* Content Type */}
          <div className="space-y-2">
            <Label>Content Type</Label>
            <Select
              value={formData.contentType}
              onValueChange={(value) => setFormData({ ...formData, contentType: value })}
              required
            >
              <SelectTrigger className="bg-secondary border-border">
                <SelectValue placeholder="Select content type" />
              </SelectTrigger>
              <SelectContent>
                {contentTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    <div className="flex items-center gap-2">
                      <type.icon className="h-4 w-4" />
                      {type.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* URL */}
          <div className="space-y-2">
            <Label htmlFor="url">Source URL</Label>
            <Input
              id="url"
              type="url"
              placeholder="https://github.com/user/repo"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              className="bg-secondary border-border"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe why this content is worth preserving..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="bg-secondary border-border min-h-[100px]"
              required
            />
          </div>

          {/* Importance Level */}
          <div className="space-y-2">
            <Label>Importance Level</Label>
            <div className="grid grid-cols-2 gap-3">
              {importanceLevels.map((level) => (
                <button
                  key={level.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, importance: level.value })}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    formData.importance === level.value
                      ? "border-primary bg-primary/10"
                      : "border-border bg-secondary hover:border-primary/50"
                  }`}
                >
                  <p className="font-medium text-foreground">{level.label}</p>
                  <p className="text-xs text-muted-foreground">{level.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90"
            disabled={isSubmitting || isSuccess}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Uploading to IPFS...
              </>
            ) : isSuccess ? (
              <>
                <CheckCircle className="mr-2 h-4 w-4" />
                Successfully Preserved!
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Upload & Preserve
              </>
            )}
          </Button>
        </form>
      </div>
    </AppShell>
  )
}
