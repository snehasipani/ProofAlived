"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  AlertTriangle,
  Clock,
  Github,
  Globe,
  FileText,
  Database,
  Heart,
  Shield,
  Loader2,
  CheckCircle,
  Search,
  Filter,
} from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Link from "next/link"

const typeIcons = {
  github: Github,
  website: Globe,
  research: FileText,
  dataset: Database,
}

const atRiskAssets = [
  {
    id: "2",
    title: "AI Research Paper - GPT Architecture",
    type: "research" as const,
    cid: "QmYwAPJzv5CZsnAzt8auVZRn8HVg8bVnzFCCr4cGJ3R5dX",
    daysUntilExpiry: 3,
    sponsorshipPool: "0.45",
    rescueCost: "0.15",
    impactScore: 88,
  },
  {
    id: "5",
    title: "TensorFlow Documentation",
    type: "github" as const,
    cid: "QmPK1s3pNYLi9ERiq3BDxKa4XosgWwFRQUydHUtz4YgpqB",
    daysUntilExpiry: 5,
    sponsorshipPool: "0.22",
    rescueCost: "0.20",
    impactScore: 76,
  },
  {
    id: "6",
    title: "OpenAI API Documentation",
    type: "website" as const,
    cid: "QmQ9WgPkJ7KTJBqtZLoL8K9n9kCqp3E9gYHkq3JqPnR5dY",
    daysUntilExpiry: 7,
    sponsorshipPool: "0.78",
    rescueCost: "0.12",
    impactScore: 92,
  },
  {
    id: "7",
    title: "MNIST Dataset Full",
    type: "dataset" as const,
    cid: "QmRt5s6pNYLi9ERiq3BDxKa4XosgWwFRQUydHUtz4Ygpqc",
    daysUntilExpiry: 12,
    sponsorshipPool: "0.35",
    rescueCost: "0.18",
    impactScore: 71,
  },
  {
    id: "8",
    title: "Hugging Face Transformers",
    type: "github" as const,
    cid: "QmTu6s7pNYLi9ERiq3BDxKa4XosgWwFRQUydHUtz4YgpqD",
    daysUntilExpiry: 15,
    sponsorshipPool: "1.05",
    rescueCost: "0.25",
    impactScore: 95,
  },
]

export default function RescuePage() {
  const [filter, setFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [rescuingId, setRescuingId] = useState<string | null>(null)
  const [rescuedIds, setRescuedIds] = useState<string[]>([])

  const filteredAssets = atRiskAssets
    .filter((asset) => filter === "all" || asset.type === filter)
    .filter((asset) =>
      asset.title.toLowerCase().includes(searchQuery.toLowerCase())
    )

  const handleRescue = async (id: string) => {
    setRescuingId(id)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setRescuingId(null)
    setRescuedIds((prev) => [...prev, id])
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <AlertTriangle className="h-8 w-8 text-warning" />
              Rescue Assets
            </h1>
            <p className="text-muted-foreground mt-1">
              Help preserve knowledge that is close to expiration
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-warning">{atRiskAssets.length}</p>
            <p className="text-sm text-muted-foreground">Assets need rescue</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search assets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-secondary border-border"
            />
          </div>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-full sm:w-48 bg-secondary border-border">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="github">GitHub</SelectItem>
              <SelectItem value="website">Website</SelectItem>
              <SelectItem value="research">Research</SelectItem>
              <SelectItem value="dataset">Dataset</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Assets List */}
        <div className="space-y-4">
          {filteredAssets.map((asset) => {
            const Icon = typeIcons[asset.type]
            const isRescued = rescuedIds.includes(asset.id)
            const isRescuing = rescuingId === asset.id
            const isCritical = asset.daysUntilExpiry <= 7

            return (
              <div
                key={asset.id}
                className={`glass-card rounded-xl p-5 transition-all ${
                  isCritical ? "border-destructive/50" : ""
                } ${isRescued ? "opacity-60" : ""}`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  {/* Asset Info */}
                  <div className="flex items-center gap-4 flex-1">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        isCritical ? "bg-destructive/20" : "bg-secondary"
                      }`}
                    >
                      <Icon
                        className={`h-6 w-6 ${
                          isCritical ? "text-destructive" : "text-muted-foreground"
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/asset/${asset.id}`}
                        className="font-semibold text-foreground hover:text-primary transition-colors"
                      >
                        {asset.title}
                      </Link>
                      <div className="flex items-center gap-3 mt-1">
                        <Badge variant="outline" className="text-xs capitalize">
                          {asset.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground font-mono">
                          {asset.cid.slice(0, 8)}...
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-6 text-sm">
                    <div className="text-center">
                      <div
                        className={`flex items-center gap-1 ${
                          isCritical ? "text-destructive" : "text-warning"
                        }`}
                      >
                        <Clock className="h-4 w-4" />
                        <span className="font-bold">{asset.daysUntilExpiry}d</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Until Expiry</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-foreground">{asset.impactScore}</p>
                      <p className="text-xs text-muted-foreground">Impact</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-primary">{asset.sponsorshipPool} ETH</p>
                      <p className="text-xs text-muted-foreground">Pool</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-1"
                      asChild
                    >
                      <Link href={`/asset/${asset.id}`}>
                        <Heart className="h-4 w-4" />
                        Sponsor
                      </Link>
                    </Button>
                    <Button
                      size="sm"
                      className={`gap-1 ${
                        isRescued
                          ? "bg-success hover:bg-success/90"
                          : "bg-warning hover:bg-warning/90 text-warning-foreground"
                      }`}
                      disabled={isRescuing || isRescued}
                      onClick={() => handleRescue(asset.id)}
                    >
                      {isRescuing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : isRescued ? (
                        <CheckCircle className="h-4 w-4" />
                      ) : (
                        <Shield className="h-4 w-4" />
                      )}
                      {isRescued ? "Rescued" : `Rescue (${asset.rescueCost} ETH)`}
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {filteredAssets.length === 0 && (
          <div className="text-center py-12">
            <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground">No assets found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>
    </AppShell>
  )
}
