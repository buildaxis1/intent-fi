"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import { useState } from "react"
import { AuthModal } from "@/components/auth-modal"

export function HeroSection() {
  const [authModalOpen, setAuthModalOpen] = useState(false)

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)]" />

        <div className="container relative z-10 px-4 py-24 mx-auto">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            {/* Logo/Brand */}
            <div className="flex items-center justify-center gap-2 mb-8">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary via-[#00ffaa] to-[#00ff55] glow-green" />
              <span className="text-2xl font-bold">IntentFi</span>
            </div>

            {/* Main headline */}
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">
              State your intent, <span className="text-primary glow-green-text">execute DeFi</span> strategies in one
              click.
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Transform natural language into powerful DeFi strategies. Simulate, verify, and execute with confidence.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 glow-green text-lg px-8 h-14"
                onClick={() => setAuthModalOpen(true)}
              >
                Launch App
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary text-lg px-8 h-14 bg-transparent"
                onClick={() => setAuthModalOpen(true)}
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Try Simulation
              </Button>
            </div>

            {/* Flow diagram animation */}
            <div className="pt-16">
              <FlowDiagram />
            </div>
          </div>
        </div>
      </section>

      <AuthModal open={authModalOpen} onOpenChange={setAuthModalOpen} />
    </>
  )
}

function FlowDiagram() {
  const steps = [
    { label: "Intent", icon: "💬" },
    { label: "Simulation", icon: "🔮" },
    { label: "Execution", icon: "⚡" },
    { label: "Yield", icon: "💰" },
  ]

  return (
    <div className="flex items-center justify-center gap-4 flex-wrap">
      {steps.map((step, index) => (
        <div key={step.label} className="flex items-center gap-4">
          <div className="flex flex-col items-center gap-2 group">
            <div className="w-20 h-20 rounded-xl bg-card border border-primary/20 flex items-center justify-center text-3xl transition-all group-hover:border-primary group-hover:glow-green">
              {step.icon}
            </div>
            <span className="text-sm font-medium text-muted-foreground">{step.label}</span>
          </div>
          {index < steps.length - 1 && <ArrowRight className="h-6 w-6 text-primary hidden sm:block" />}
        </div>
      ))}
    </div>
  )
}
