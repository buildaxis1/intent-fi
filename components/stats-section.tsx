"use client"

import { useEffect, useState } from "react"

export function StatsSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const stats = [
    { value: "$2.5B+", label: "Total Value Locked" },
    { value: "50K+", label: "Active Users" },
    { value: "98.5%", label: "Success Rate" },
    { value: "1M+", label: "Strategies Executed" },
  ]

  return (
    <section className="py-16 border-y border-border bg-card/30">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(20px)",
                transition: `all 0.5s ease ${index * 0.1}s`,
              }}
            >
              <p className="text-3xl md:text-4xl font-bold text-primary glow-green-text mb-2">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
