"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Wallet, Key } from "lucide-react"

interface AuthModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AuthModal({ open, onOpenChange }: AuthModalProps) {
  const [isConnecting, setIsConnecting] = useState(false)

  const handleProtoLogin = async () => {
    setIsConnecting(true)
    // Simulate Proto login
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsConnecting(false)
    onOpenChange(false)
    // Redirect to dashboard
    window.location.href = "/dashboard"
  }

  const handleWalletConnect = async () => {
    setIsConnecting(true)
    // Simulate wallet connection
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsConnecting(false)
    onOpenChange(false)
    // Redirect to dashboard
    window.location.href = "/dashboard"
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-card border-border">
        <DialogHeader className="space-y-4">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary via-[#00ffaa] to-[#00ff55] glow-green" />
            <span className="text-2xl font-bold">IntentFi</span>
          </div>

          <DialogTitle className="text-2xl text-center">Connect to IntentFi</DialogTitle>
          <DialogDescription className="text-center text-muted-foreground">
            Execute DeFi strategies with natural language
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 mt-4">
          {/* Primary: Proto Login */}
          <Button
            onClick={handleProtoLogin}
            disabled={isConnecting}
            className="w-full h-14 bg-primary text-primary-foreground hover:bg-primary/90 glow-green text-base"
          >
            <Key className="mr-2 h-5 w-5" />
            {isConnecting ? "Connecting..." : "Login with Proto"}
          </Button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          {/* Secondary: Wallet Connect */}
          <Button
            onClick={handleWalletConnect}
            disabled={isConnecting}
            variant="outline"
            className="w-full h-14 border-primary/30 hover:bg-primary/10 hover:border-primary text-base bg-transparent"
          >
            <Wallet className="mr-2 h-5 w-5" />
            Connect Wallet
          </Button>
        </div>

        <p className="text-xs text-center text-muted-foreground mt-6">
          By connecting, you agree to our Terms of Service and Privacy Policy
        </p>
      </DialogContent>
    </Dialog>
  )
}
