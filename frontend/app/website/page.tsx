"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Globe,
  Search,
  Loader2,
  Archive,
  CheckCircle,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Code,
  Clock,
} from "lucide-react"

interface WebsiteMetadata {
  title: string
  url: string
  description: string
  pageCount: number
  imageCount: number
  scriptCount: number
  totalSize: string
  lastCrawled: string
  status: "available" | "partial" | "offline"
}

export default function WebsiteArchivePage() {
  const [websiteUrl, setWebsiteUrl] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isArchiving, setIsArchiving] = useState(false)
  const [isArchived, setIsArchived] = useState(false)
  const [metadata, setMetadata] = useState<WebsiteMetadata | null>(null)

  const fetchPreview = async () => {
    if (!websiteUrl) return
    
    setIsLoading(true)
    setMetadata(null)
    
    await new Promise((resolve) => setTimeout(resolve, 2000))
    
    setMetadata({
      title: "MDN Web Docs",
      url: websiteUrl,
      description: "Resources for developers, by developers. Documenting web technologies including CSS, HTML, and JavaScript.",
      pageCount: 12847,
      imageCount: 3241,
      scriptCount: 156,
      totalSize: "1.2 GB",
      lastCrawled: "Just now",
      status: "available",
    })
    
    setIsLoading(false)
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
            <Globe className="h-8 w-8 text-primary" />
            Website Archive
          </h1>
          <p className="text-muted-foreground mt-1">
            Capture and preserve website snapshots on IPFS
          </p>
        </div>

        {/* URL Input */}
        <div className="glass-card rounded-xl p-6">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="https://example.com"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                className="pl-10 bg-secondary border-border"
              />
            </div>
            <Button
              onClick={fetchPreview}
              disabled={isLoading || !websiteUrl}
              className="bg-primary hover:bg-primary/90"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
              <span className="ml-2">Preview</span>
            </Button>
          </div>
        </div>

        {/* Preview Section */}
        {metadata && (
          <div className="glass-card rounded-xl overflow-hidden">
            {/* Preview Header */}
            <div className="bg-secondary/50 p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/60" />
                  <div className="w-3 h-3 rounded-full bg-warning/60" />
                  <div className="w-3 h-3 rounded-full bg-success/60" />
                </div>
                <div className="flex-1 bg-secondary rounded px-3 py-1 text-sm text-muted-foreground truncate">
                  {metadata.url}
                </div>
              </div>
            </div>

            {/* Preview Content */}
            <div className="p-6 space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">{metadata.title}</h2>
                  <a
                    href={metadata.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline flex items-center gap-1 text-sm mt-1"
                  >
                    {metadata.url}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <Badge
                  variant="outline"
                  className={
                    metadata.status === "available"
                      ? "border-success text-success"
                      : metadata.status === "partial"
                      ? "border-warning text-warning"
                      : "border-destructive text-destructive"
                  }
                >
                  {metadata.status === "available" ? "Fully Available" : metadata.status === "partial" ? "Partially Available" : "Offline"}
                </Badge>
              </div>

              <p className="text-foreground/80">{metadata.description}</p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-secondary rounded-lg p-4">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <FileText className="h-4 w-4" />
                    <span className="text-sm">Pages</span>
                  </div>
                  <p className="text-xl font-bold text-foreground">
                    {metadata.pageCount.toLocaleString()}
                  </p>
                </div>
                <div className="bg-secondary rounded-lg p-4">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <ImageIcon className="h-4 w-4" />
                    <span className="text-sm">Images</span>
                  </div>
                  <p className="text-xl font-bold text-foreground">
                    {metadata.imageCount.toLocaleString()}
                  </p>
                </div>
                <div className="bg-secondary rounded-lg p-4">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Code className="h-4 w-4" />
                    <span className="text-sm">Scripts</span>
                  </div>
                  <p className="text-xl font-bold text-foreground">{metadata.scriptCount}</p>
                </div>
                <div className="bg-secondary rounded-lg p-4">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">Total Size</span>
                  </div>
                  <p className="text-xl font-bold text-foreground">{metadata.totalSize}</p>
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
                    Creating Snapshot...
                  </>
                ) : isArchived ? (
                  <>
                    <CheckCircle className="mr-2 h-5 w-5" />
                    Successfully Archived!
                  </>
                ) : (
                  <>
                    <Archive className="mr-2 h-5 w-5" />
                    Archive Website
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  )
}
