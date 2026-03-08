"use client"

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from "recharts"

const data = [
  { name: "Safe", value: 847, color: "oklch(0.7 0.18 150)" },
  { name: "At Risk", value: 124, color: "oklch(0.8 0.15 80)" },
  { name: "Critical", value: 29, color: "oklch(0.6 0.2 25)" },
]

export function StatusChart() {
  return (
    <div className="glass-card rounded-xl p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">Asset Status Distribution</h3>
        <p className="text-sm text-muted-foreground">
          Current preservation health overview
        </p>
      </div>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.16 0.01 260)",
                border: "1px solid oklch(0.28 0.02 260)",
                borderRadius: "8px",
                color: "oklch(0.95 0 0)",
              }}
            />
            <Legend
              formatter={(value) => (
                <span style={{ color: "oklch(0.95 0 0)" }}>{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
