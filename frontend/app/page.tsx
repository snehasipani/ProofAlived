"use client"

import { AppShell } from "@/components/layout/app-shell"
import { StatCard } from "@/components/dashboard/stat-card"
import { AssetCard } from "@/components/dashboard/asset-card"
import { ImpactChart } from "@/components/dashboard/impact-chart"
import { StatusChart } from "@/components/dashboard/status-chart"
import { OracleHealth } from "@/components/dashboard/oracle-alert"
import {
  Archive,
  AlertTriangle,
  Wallet,
  Activity,
  TrendingUp,
  Shield,
} from "lucide-react"

const recentAssets = [
  {
    id: "1",
    title: "React Documentation",
    type: "github" as const,
    cid: "QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco",
    impactScore: 94,
    daysUntilExpiry: 45,
    sponsorshipPool: "1.24",
  },
  {
    id: "2",
    title: "AI Research Paper - GPT Architecture",
    type: "research" as const,
    cid: "QmYwAPJzv5CZsnAzt8auVZRn8HVg8bVnzFCCr4cGJ3R5dX",
    impactScore: 88,
    daysUntilExpiry: 5,
    sponsorshipPool: "0.45",
    isAtRisk: true,
  },
  {
    id: "3",
    title: "Web Archive - MDN Docs",
    type: "website" as const,
    cid: "QmPK1s3pNYLi9ERiq3BDxKa4XosgWwFRQUydHUtz4YgpqB",
    impactScore: 76,
    daysUntilExpiry: 120,
    sponsorshipPool: "2.10",
  },
  {
    id: "4",
    title: "ImageNet Dataset Subset",
    type: "dataset" as const,
    cid: "QmQ9WgPkJ7KTJBqtZLoL8K9n9kCqp3E9gYHkq3JqPnR5dY",
    impactScore: 82,
    daysUntilExpiry: 22,
    sponsorshipPool: "0.78",
  },
]

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Monitor and manage your preserved knowledge assets
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Assets Preserved"
            value="1,247"
            change="+12.5% from last month"
            changeType="positive"
            icon={Archive}
            iconColor="text-primary"
          />
          <StatCard
            title="Assets at Risk"
            value="29"
            change="5 critical, 24 warning"
            changeType="negative"
            icon={AlertTriangle}
            iconColor="text-warning"
          />
          <StatCard
            title="Sponsorship Pool"
            value="48.6 ETH"
            change="+3.2 ETH this week"
            changeType="positive"
            icon={Wallet}
            iconColor="text-success"
          />
          <StatCard
            title="Oracle Health"
            value="98.7%"
            change="All systems operational"
            changeType="positive"
            icon={Activity}
            iconColor="text-primary"
          />
        </div>

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-2">
          <ImpactChart />
          <StatusChart />
        </div>

        {/* Recent Assets & Oracle Health */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">Recent Assets</h2>
              <a
                href="/collections"
                className="text-sm text-primary hover:underline"
              >
                View all
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {recentAssets.map((asset) => (
                <AssetCard key={asset.id} {...asset} />
              ))}
            </div>
          </div>
          <div>
            <OracleHealth />
          </div>
        </div>
      </div>
    </AppShell>
  )
}
