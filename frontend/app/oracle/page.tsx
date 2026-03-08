"use client"

import { AppShell } from "@/components/layout/app-shell"
import { Badge } from "@/components/ui/badge"
import {
  Activity,
  Github,
  Globe,
  Link2,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Clock,
  Zap,
  Server,
  Database,
  RefreshCw,
} from "lucide-react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const oracleServices = [
  {
    name: "GitHub Monitor",
    icon: Github,
    status: "healthy",
    uptime: "99.98%",
    latency: "45ms",
    lastCheck: "10 sec ago",
    checksToday: 12847,
    eventsToday: 234,
  },
  {
    name: "Website Monitor",
    icon: Globe,
    status: "healthy",
    uptime: "99.95%",
    latency: "78ms",
    lastCheck: "15 sec ago",
    checksToday: 8934,
    eventsToday: 156,
  },
  {
    name: "Domain Monitor",
    icon: Link2,
    status: "warning",
    uptime: "98.72%",
    latency: "234ms",
    lastCheck: "2 min ago",
    checksToday: 4521,
    eventsToday: 89,
  },
  {
    name: "IPFS Gateway",
    icon: Database,
    status: "healthy",
    uptime: "99.99%",
    latency: "32ms",
    lastCheck: "5 sec ago",
    checksToday: 24156,
    eventsToday: 567,
  },
]

const recentEvents = [
  {
    id: 1,
    type: "github",
    message: "Repository facebook/react updated - new release detected",
    timestamp: "2 min ago",
    severity: "info",
  },
  {
    id: 2,
    type: "website",
    message: "MDN Web Docs snapshot verified successfully",
    timestamp: "5 min ago",
    severity: "success",
  },
  {
    id: 3,
    type: "domain",
    message: "Domain expiration warning: docs.example.com (14 days)",
    timestamp: "12 min ago",
    severity: "warning",
  },
  {
    id: 4,
    type: "github",
    message: "Repository archived: tensorflow/models",
    timestamp: "18 min ago",
    severity: "success",
  },
  {
    id: 5,
    type: "ipfs",
    message: "IPFS pin verification completed for 156 assets",
    timestamp: "25 min ago",
    severity: "success",
  },
  {
    id: 6,
    type: "domain",
    message: "DNS propagation detected: api.openai.com",
    timestamp: "32 min ago",
    severity: "info",
  },
]

const healthData = [
  { time: "00:00", github: 100, website: 100, domain: 98, ipfs: 100 },
  { time: "04:00", github: 100, website: 99, domain: 97, ipfs: 100 },
  { time: "08:00", github: 100, website: 100, domain: 99, ipfs: 100 },
  { time: "12:00", github: 99, website: 100, domain: 96, ipfs: 100 },
  { time: "16:00", github: 100, website: 100, domain: 98, ipfs: 100 },
  { time: "20:00", github: 100, website: 100, domain: 97, ipfs: 100 },
  { time: "Now", github: 100, website: 100, domain: 98, ipfs: 100 },
]

const statusConfig = {
  healthy: { icon: CheckCircle, color: "text-success", bg: "bg-success/10" },
  warning: { icon: AlertTriangle, color: "text-warning", bg: "bg-warning/10" },
  error: { icon: XCircle, color: "text-destructive", bg: "bg-destructive/10" },
}

const severityConfig = {
  success: { color: "text-success", bg: "bg-success/10" },
  warning: { color: "text-warning", bg: "bg-warning/10" },
  error: { color: "text-destructive", bg: "bg-destructive/10" },
  info: { color: "text-primary", bg: "bg-primary/10" },
}

export default function OracleMonitorPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <Activity className="h-8 w-8 text-primary" />
              Oracle Monitor
            </h1>
            <p className="text-muted-foreground mt-1">
              Real-time monitoring of all oracle services
            </p>
          </div>
          <div className="flex items-center gap-2 text-success">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-sm font-medium">All Systems Operational</span>
          </div>
        </div>

        {/* Oracle Services Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {oracleServices.map((service) => {
            const statusCfg = statusConfig[service.status as keyof typeof statusConfig]
            const StatusIcon = statusCfg.icon
            const ServiceIcon = service.icon

            return (
              <div key={service.name} className="glass-card rounded-xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                      <ServiceIcon className="h-5 w-5 text-foreground" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">{service.name}</h3>
                      <p className="text-xs text-muted-foreground">{service.lastCheck}</p>
                    </div>
                  </div>
                  <div className={`p-1.5 rounded-full ${statusCfg.bg}`}>
                    <StatusIcon className={`h-4 w-4 ${statusCfg.color}`} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Uptime</p>
                    <p className="font-semibold text-foreground">{service.uptime}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Latency</p>
                    <p className="font-semibold text-foreground">{service.latency}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Checks</p>
                    <p className="font-semibold text-foreground">
                      {service.checksToday.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Events</p>
                    <p className="font-semibold text-foreground">{service.eventsToday}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Health Timeline Chart */}
        <div className="glass-card rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Health Timeline</h3>
              <p className="text-sm text-muted-foreground">24-hour service availability</p>
            </div>
            <Badge variant="outline" className="gap-1">
              <RefreshCw className="h-3 w-3" />
              Live
            </Badge>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={healthData}>
                <defs>
                  <linearGradient id="githubGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.7 0.18 150)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.7 0.18 150)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="domainGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.8 0.15 80)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.8 0.15 80)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.28 0.02 260)" />
                <XAxis
                  dataKey="time"
                  stroke="oklch(0.65 0 0)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  domain={[90, 100]}
                  stroke="oklch(0.65 0 0)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.16 0.01 260)",
                    border: "1px solid oklch(0.28 0.02 260)",
                    borderRadius: "8px",
                    color: "oklch(0.95 0 0)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="github"
                  stroke="oklch(0.7 0.18 150)"
                  strokeWidth={2}
                  fill="url(#githubGradient)"
                  name="GitHub"
                />
                <Area
                  type="monotone"
                  dataKey="domain"
                  stroke="oklch(0.8 0.15 80)"
                  strokeWidth={2}
                  fill="url(#domainGradient)"
                  name="Domain"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Events */}
        <div className="glass-card rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Recent Events</h3>
            <Badge variant="secondary">{recentEvents.length} events</Badge>
          </div>
          <div className="space-y-3">
            {recentEvents.map((event) => {
              const severity = severityConfig[event.severity as keyof typeof severityConfig]
              return (
                <div
                  key={event.id}
                  className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50"
                >
                  <div className={`p-1.5 rounded-full ${severity.bg} mt-0.5`}>
                    <Zap className={`h-3.5 w-3.5 ${severity.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground">{event.message}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs capitalize">
                        {event.type}
                      </Badge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {event.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
