"use client"

import { cn } from "@/lib/utils"

interface ImpactMeterProps {
  score: number
  size?: "sm" | "md" | "lg"
}

export function ImpactMeter({ score, size = "md" }: ImpactMeterProps) {
  const getColor = () => {
    if (score >= 80) return "text-success"
    if (score >= 50) return "text-primary"
    if (score >= 30) return "text-warning"
    return "text-destructive"
  }

  const getLabel = () => {
    if (score >= 80) return "Excellent"
    if (score >= 50) return "Good"
    if (score >= 30) return "Fair"
    return "Low"
  }

  const sizeClasses = {
    sm: "text-2xl",
    md: "text-4xl",
    lg: "text-6xl",
  }

  const circumference = 2 * Math.PI * 45
  const strokeDashoffset = circumference - (score / 100) * circumference

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <svg
          className={cn("transform -rotate-90", size === "sm" ? "w-20 h-20" : size === "lg" ? "w-32 h-32" : "w-24 h-24")}
          viewBox="0 0 100 100"
        >
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-secondary"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={cn("transition-all duration-1000", getColor())}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn("font-bold", sizeClasses[size], getColor())}>
            {score}
          </span>
        </div>
      </div>
      <p className={cn("text-sm font-medium mt-2", getColor())}>{getLabel()}</p>
    </div>
  )
}
