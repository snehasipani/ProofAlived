"use client"

import { use, useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import {
  Github,
  Globe,
  FileText,
  Database,
  Clock,
  TrendingUp,
  Wallet,
  User,
  Copy,
  ExternalLink,
  AlertTriangle,
  Shield,
  Heart,
  Loader2,
  CheckCircle,
} from "lucide-react"
import { CountdownTimer } from "@/components/shared/countdown-timer"
import { ImpactMeter } from "@/components/shared/impact-meter"

const typeIcons = {
  github: Github,
  website: Globe,
  research: FileText,
  dataset: Database,
}

// Mock data - would come from API
const assetData = {
  id: "1",
  title: "React Documentation",
  type: "github" as const,
  cid: "QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco",
  owner: "0x742d35Cc6634C0532925a3b844Bc9e7595f3Bd21",
  impactScore: 94,
  importanceLevel: "high",
  expirationDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
  sponsorshipPool: "1.24",
  totalSponsors: 12,
  description: "Official React documentation preserved for future generations. This archive contains the complete documentation including tutorials, API reference, and best practices.",
  createdAt: "2024-01-15",
  lastVerified: "2024-01-20",
  verificationCount: 847,
  sourceUrl: "https://github.com/facebook/react",
}

export default function AssetDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [isSponsoring, setIsSponsoring] = useState(false)
  const [isRescuing, setIsRescuing] = useState(false)
  const [sponsorAmount, setSponsorAmount] = useState("0.1")
  const [showSuccess, setShowSuccess] = useState(false)

  const Icon = typeIcons[assetData.type]

  const handleSponsor = async () => {
    setIsSponsoring(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSponsoring(false)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const handleRescue = async () => {
    setIsRescuing(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsRescuing(false)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center">
              <Icon className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{assetData.title}</h1>
              <div className="flex items-center gap-3 mt-1">
                <Badge variant="outline" className="capitalize">
                  {assetData.type}
                </Badge>
                <Badge
                  variant="outline"
                  className={
                    assetData.importanceLevel === "critical"
                      ? "border-destructive text-destructive"
                      : assetData.importanceLevel === "high"
                      ? "border-warning text-warning"
                      : "border-muted-foreground text-muted-foreground"
                  }
                >
                  {assetData.importanceLevel} importance
                </Badge>
              </div>
            </div>
          </div>
          <a
            href={assetData.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-primary hover:underline text-sm"
          >
            View Source <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* IPFS CID */}
            <div className="glass-card rounded-xl p-5">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">IPFS Content ID</h3>
              <div className="flex items-center gap-2 bg-secondary rounded-lg p-3">
                <code className="flex-1 text-sm text-foreground font-mono truncate">
                  {assetData.cid}
                </code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(assetData.cid)}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Description */}
            <div className="glass-card rounded-xl p-5">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Description</h3>
              <p className="text-foreground/80">{assetData.description}</p>
            </div>

            {/* Owner */}
            <div className="glass-card rounded-xl p-5">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Owner</h3>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <code className="text-sm text-foreground font-mono">
                    {assetData.owner.slice(0, 10)}...{assetData.owner.slice(-8)}
                  </code>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(assetData.owner)}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="glass-card rounded-lg p-4">
                <p className="text-xs text-muted-foreground">Created</p>
                <p className="text-lg font-semibold text-foreground">{assetData.createdAt}</p>
              </div>
              <div className="glass-card rounded-lg p-4">
                <p className="text-xs text-muted-foreground">Last Verified</p>
                <p className="text-lg font-semibold text-foreground">{assetData.lastVerified}</p>
              </div>
              <div className="glass-card rounded-lg p-4">
                <p className="text-xs text-muted-foreground">Verifications</p>
                <p className="text-lg font-semibold text-foreground">{assetData.verificationCount}</p>
              </div>
              <div className="glass-card rounded-lg p-4">
                <p className="text-xs text-muted-foreground">Total Sponsors</p>
                <p className="text-lg font-semibold text-foreground">{assetData.totalSponsors}</p>
              </div>
            </div>
          </div>

          {/* Right Column - Actions */}
          <div className="space-y-6">
            {/* Impact Score */}
            <div className="glass-card rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-muted-foreground">Impact Score</h3>
                <TrendingUp className="h-4 w-4 text-primary" />
              </div>
              <ImpactMeter score={assetData.impactScore} />
            </div>

            {/* Countdown */}
            <div className="glass-card rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-muted-foreground">Expires In</h3>
                <Clock className="h-4 w-4 text-warning" />
              </div>
              <CountdownTimer targetDate={assetData.expirationDate} />
            </div>

            {/* Sponsorship Pool */}
            <div className="glass-card rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-muted-foreground">Sponsorship Pool</h3>
                <Wallet className="h-4 w-4 text-success" />
              </div>
              <p className="text-3xl font-bold text-primary">{assetData.sponsorshipPool} ETH</p>
              <p className="text-xs text-muted-foreground mt-1">
                from {assetData.totalSponsors} sponsors
              </p>
            </div>

            {/* Sponsor Form */}
            <div className="glass-card rounded-xl p-5 space-y-4">
              <h3 className="font-medium text-foreground flex items-center gap-2">
                <Heart className="h-4 w-4 text-primary" />
                Sponsor This Asset
              </h3>
              <div className="flex gap-2">
                <Input
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={sponsorAmount}
                  onChange={(e) => setSponsorAmount(e.target.value)}
                  className="bg-secondary border-border"
                />
                <span className="flex items-center text-muted-foreground">ETH</span>
              </div>
              <Button
                onClick={handleSponsor}
                disabled={isSponsoring}
                className="w-full bg-primary hover:bg-primary/90"
              >
                {isSponsoring ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : showSuccess ? (
                  <CheckCircle className="mr-2 h-4 w-4" />
                ) : (
                  <Heart className="mr-2 h-4 w-4" />
                )}
                {showSuccess ? "Sponsored!" : "Sponsor Now"}
              </Button>
            </div>

            {/* Rescue Button */}
            <Button
              onClick={handleRescue}
              disabled={isRescuing}
              variant="outline"
              className="w-full border-warning text-warning hover:bg-warning/10"
            >
              {isRescuing ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <AlertTriangle className="mr-2 h-4 w-4" />
              )}
              Rescue Asset
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
