"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useState } from "react"
import { AuthModal } from "@/components/auth-modal"

export function CTASection() {
  const [authModalOpen, setAuthModalOpen] = useState(false)

  return (
    <>
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

        <div className="container relative z-10 px-4 mx-auto text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-6xl font-bold text-balance">
              Ready to <span className="text-primary glow-green-text">simplify</span> your DeFi?
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of users executing sophisticated DeFi strategies with natural language
            </p>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 glow-green text-lg px-12 h-16"
              onClick={() => setAuthModalOpen(true)}
            >
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      <AuthModal open={authModalOpen} onOpenChange={setAuthModalOpen} />
    </>
  )
}
