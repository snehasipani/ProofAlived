"use client"

import { Activity, CheckCircle, AlertTriangle, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface OracleAlertProps {
  name: string
  status: "healthy" | "warning" | "error"
  lastUpdate: string
  message?: string
}

const statusConfig = {
  healthy: {
    icon: CheckCircle,
    color: "text-success",
    bgColor: "bg-success/10",
    label: "Healthy",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-warning",
    bgColor: "bg-warning/10",
    label: "Warning",
  },
  error: {
    icon: XCircle,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    label: "Error",
  },
}

export function OracleAlert({ name, status, lastUpdate, message }: OracleAlertProps) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <div className={cn("flex items-center gap-4 rounded-lg p-3", config.bgColor)}>
      <div className={cn("rounded-full p-1.5", config.bgColor)}>
        <Icon className={cn("h-4 w-4", config.color)} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-foreground">{name}</p>
          <span className={cn("text-xs font-medium", config.color)}>{config.label}</span>
        </div>
        {message && <p className="text-xs text-muted-foreground truncate">{message}</p>}
        <p className="text-xs text-muted-foreground mt-0.5">{lastUpdate}</p>
      </div>
    </div>
  )
}

export function OracleHealth() {
  const oracles = [
    { name: "GitHub Monitor", status: "healthy" as const, lastUpdate: "2 min ago" },
    { name: "Website Monitor", status: "healthy" as const, lastUpdate: "1 min ago" },
    { name: "Domain Monitor", status: "warning" as const, lastUpdate: "5 min ago", message: "Slow response times detected" },
    { name: "IPFS Gateway", status: "healthy" as const, lastUpdate: "30 sec ago" },
  ]

  return (
    <div className="glass-card rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Oracle Health</h3>
          <p className="text-sm text-muted-foreground">Real-time monitoring status</p>
        </div>
        <div className="flex items-center gap-1.5 text-success">
          <Activity className="h-4 w-4 animate-pulse" />
          <span className="text-xs font-medium">Live</span>
        </div>
      </div>
      <div className="space-y-2">
        {oracles.map((oracle) => (
          <OracleAlert key={oracle.name} {...oracle} />
        ))}
      </div>
    </div>
  )
}
