"use client"

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const data = [
  { date: "Jan", impact: 2400, preserved: 120 },
  { date: "Feb", impact: 3200, preserved: 180 },
  { date: "Mar", impact: 4100, preserved: 250 },
  { date: "Apr", impact: 5800, preserved: 340 },
  { date: "May", impact: 7200, preserved: 420 },
  { date: "Jun", impact: 8900, preserved: 510 },
  { date: "Jul", impact: 11200, preserved: 620 },
]

export function ImpactChart() {
  return (
    <div className="glass-card rounded-xl p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">Impact Score Trends</h3>
        <p className="text-sm text-muted-foreground">
          Total knowledge impact over time
        </p>
      </div>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="impactGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="oklch(0.7 0.18 180)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="oklch(0.7 0.18 180)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.28 0.02 260)" />
            <XAxis
              dataKey="date"
              stroke="oklch(0.65 0 0)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="oklch(0.65 0 0)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value / 1000}k`}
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
              dataKey="impact"
              stroke="oklch(0.7 0.18 180)"
              strokeWidth={2}
              fill="url(#impactGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
