"use client"

import { useState, useRef } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  FileText,
  Upload,
  Loader2,
  Archive,
  CheckCircle,
  Brain,
  Users,
  Calendar,
  BookOpen,
  Star,
} from "lucide-react"

interface PaperMetadata {
  title: string
  authors: string[]
  abstract: string
  credibilityScore: number
  citations: number
  publishDate: string
  journal: string
  doi: string
  pages: number
  fileSize: string
}

export default function ResearchArchivePage() {
  const [isDragging, setIsDragging] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isArchiving, setIsArchiving] = useState(false)
  const [isArchived, setIsArchived] = useState(false)
  const [metadata, setMetadata] = useState<PaperMetadata | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    setIsAnalyzing(true)
    setMetadata(null)
    
    await new Promise((resolve) => setTimeout(resolve, 2500))
    
    setMetadata({
      title: "Attention Is All You Need",
      authors: ["Ashish Vaswani", "Noam Shazeer", "Niki Parmar", "Jakob Uszkoreit"],
      abstract: "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks that include an encoder and a decoder. The best performing models also connect the encoder and decoder through an attention mechanism. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.",
      credibilityScore: 98,
      citations: 89547,
      publishDate: "2017-06-12",
      journal: "NeurIPS 2017",
      doi: "10.48550/arXiv.1706.03762",
      pages: 15,
      fileSize: "2.4 MB",
    })
    
    setIsAnalyzing(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type === "application/pdf") {
      handleFile(file)
    }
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
            <FileText className="h-8 w-8 text-chart-2" />
            Research Archive
          </h1>
          <p className="text-muted-foreground mt-1">
            Preserve research papers with AI-powered credibility analysis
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
            accept=".pdf"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleFile(file)
            }}
          />
          
          <div className="text-center space-y-4">
            {isAnalyzing ? (
              <>
                <div className="mx-auto w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                  <Brain className="h-8 w-8 text-primary animate-pulse" />
                </div>
                <div>
                  <p className="text-lg font-medium text-foreground">Analyzing Paper...</p>
                  <p className="text-sm text-muted-foreground">
                    AI is evaluating credibility and extracting metadata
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
                    Drop your research paper here
                  </p>
                  <p className="text-sm text-muted-foreground">
                    or click to browse (PDF only)
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Analysis Results */}
        {metadata && (
          <div className="glass-card rounded-xl p-6 space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-xl font-bold text-foreground">{metadata.title}</h2>
                <p className="text-muted-foreground mt-1">
                  {metadata.authors.join(", ")}
                </p>
              </div>
            </div>

            {/* AI Credibility Score */}
            <div className="bg-secondary rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-primary" />
                  <span className="font-medium text-foreground">AI Credibility Score</span>
                </div>
                <span className="text-2xl font-bold text-primary">{metadata.credibilityScore}%</span>
              </div>
              <Progress value={metadata.credibilityScore} className="h-2" />
              <p className="text-xs text-muted-foreground mt-2">
                Based on citation analysis, author reputation, and peer review status
              </p>
            </div>

            {/* Abstract */}
            <div>
              <h3 className="font-semibold text-foreground mb-2">Abstract</h3>
              <p className="text-sm text-foreground/80 leading-relaxed">{metadata.abstract}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-secondary rounded-lg p-3">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Star className="h-4 w-4" />
                  <span className="text-xs">Citations</span>
                </div>
                <p className="text-lg font-bold text-foreground">
                  {metadata.citations.toLocaleString()}
                </p>
              </div>
              <div className="bg-secondary rounded-lg p-3">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <BookOpen className="h-4 w-4" />
                  <span className="text-xs">Pages</span>
                </div>
                <p className="text-lg font-bold text-foreground">{metadata.pages}</p>
              </div>
              <div className="bg-secondary rounded-lg p-3">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Calendar className="h-4 w-4" />
                  <span className="text-xs">Published</span>
                </div>
                <p className="text-lg font-bold text-foreground">{metadata.publishDate}</p>
              </div>
              <div className="bg-secondary rounded-lg p-3">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <FileText className="h-4 w-4" />
                  <span className="text-xs">Size</span>
                </div>
                <p className="text-lg font-bold text-foreground">{metadata.fileSize}</p>
              </div>
            </div>

            {/* Journal Info */}
            <div className="flex items-center gap-4 text-sm">
              <Badge variant="outline" className="border-chart-2 text-chart-2">
                {metadata.journal}
              </Badge>
              <span className="text-muted-foreground">DOI: {metadata.doi}</span>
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
                  Archiving Paper...
                </>
              ) : isArchived ? (
                <>
                  <CheckCircle className="mr-2 h-5 w-5" />
                  Successfully Archived!
                </>
              ) : (
                <>
                  <Archive className="mr-2 h-5 w-5" />
                  Archive Research Paper
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </AppShell>
  )
}
