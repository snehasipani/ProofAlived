"use client"

import Link from "next/link"
import { Github, Globe, FileText, Database, Clock, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

export type AssetType = "github" | "website" | "research" | "dataset"

interface AssetCardProps {
  id: string
  title: string
  type: AssetType
  cid: string
  impactScore: number
  daysUntilExpiry: number
  sponsorshipPool: string
  isAtRisk?: boolean
}

const typeIcons: Record<AssetType, typeof Github> = {
  github: Github,
  website: Globe,
  research: FileText,
  dataset: Database,
}

const typeColors: Record<AssetType, string> = {
  github: "bg-chart-5/20 text-chart-5",
  website: "bg-primary/20 text-primary",
  research: "bg-chart-2/20 text-chart-2",
  dataset: "bg-chart-3/20 text-chart-3",
}

export function AssetCard({
  id,
  title,
  type,
  cid,
  impactScore,
  daysUntilExpiry,
  sponsorshipPool,
  isAtRisk = false,
}: AssetCardProps) {
  const Icon = typeIcons[type]
  const riskLevel = daysUntilExpiry <= 7 ? "critical" : daysUntilExpiry <= 30 ? "warning" : "safe"

  return (
    <div
      className={cn(
        "glass-card rounded-xl p-5 transition-all duration-300",
        isAtRisk ? "hover:glow-destructive border-destructive/50" : "hover:glow-primary"
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn("rounded-lg p-2", typeColors[type])}>
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground line-clamp-1">{title}</h3>
            <p className="text-xs text-muted-foreground font-mono">
              {cid.slice(0, 8)}...{cid.slice(-6)}
            </p>
          </div>
        </div>
        <Badge
          variant="outline"
          className={cn(
            riskLevel === "critical" && "border-destructive text-destructive",
            riskLevel === "warning" && "border-warning text-warning",
            riskLevel === "safe" && "border-success text-success"
          )}
        >
          {riskLevel === "critical" ? "Critical" : riskLevel === "warning" ? "At Risk" : "Safe"}
        </Badge>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <TrendingUp className="h-3.5 w-3.5" />
            Impact Score
          </span>
          <span className="font-medium text-foreground">{impactScore}</span>
        </div>
        <Progress value={impactScore} className="h-1.5" />

        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            Expires in
          </span>
          <span
            className={cn(
              "font-medium",
              riskLevel === "critical" && "text-destructive",
              riskLevel === "warning" && "text-warning",
              riskLevel === "safe" && "text-foreground"
            )}
          >
            {daysUntilExpiry} days
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Sponsorship</span>
          <span className="font-medium text-primary">{sponsorshipPool} ETH</span>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <Button asChild variant="secondary" className="flex-1" size="sm">
          <Link href={`/asset/${id}`}>View Details</Link>
        </Button>
        {isAtRisk && (
          <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90">
            Rescue
          </Button>
        )}
      </div>
    </div>
  )
}
