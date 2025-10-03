"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  LogOut,
  Wallet,
  Copy,
  Check,
  ChevronDown,
  User,
  Menu,
  X,
  Sparkles,
  Activity,
  History,
  BarChart3,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CreateStrategyTab } from "@/components/create-strategy-tab"
import { ActiveStrategiesTab } from "@/components/active-strategies-tab"
import { HistoryTab } from "@/components/history-tab"
import { AnalyticsTab } from "@/components/analytics-tab"

export function DashboardLayout() {
  const [activeTab, setActiveTab] = useState("create")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [copied, setCopied] = useState(false)
  const walletAddress = "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"
  const balance = "$14,302.45"

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      if (!mobile && !sidebarOpen) {
        setSidebarOpen(true)
      }
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const copyAddress = () => {
    navigator.clipboard.writeText(walletAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const navItems = [
    { id: "create", label: "Create Strategy", icon: Sparkles },
    { id: "active", label: "Active Strategies", icon: Activity },
    { id: "history", label: "History", icon: History },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
  ]

  return (
    <div className="min-h-screen bg-[#0B0B0B] flex">
      {isMobile && sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30" onClick={() => setSidebarOpen(false)} />
      )}

      <aside
        className={`fixed left-0 top-0 h-full bg-[#0B0B0B] border-r border-[#1a1a1a] transition-all duration-300 z-40 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } w-64 md:translate-x-0 ${!sidebarOpen && "md:w-0"}`}
      >
        <div className="p-6 border-b border-[#1a1a1a]">
          <div className="flex items-center gap-3">
            <svg width="40" height="40" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="22" cy="22" r="20" stroke="url(#logo-gradient)" strokeWidth="0.5" opacity="0.3" />
              <path d="M22 6L32 12V24L22 30L12 24V12L22 6Z" fill="url(#logo-gradient)" />
              <path d="M24 12L18 20H22L20 28L26 20H22L24 12Z" fill="#0B0B0B" />
              <circle cx="22" cy="20" r="1.5" fill="#00ff88" className="animate-pulse" />
              <defs>
                <linearGradient id="logo-gradient" x1="6" y1="6" x2="38" y2="38">
                  <stop offset="0%" stopColor="#00ff88" />
                  <stop offset="50%" stopColor="#00ffaa" />
                  <stop offset="100%" stopColor="#00ff55" />
                </linearGradient>
              </defs>
            </svg>
            <div>
              <span className="text-lg font-bold bg-gradient-to-r from-[#00ff88] via-[#00ffaa] to-[#00ff55] bg-clip-text text-transparent">
                IntentFi
              </span>
              <p className="text-xs text-gray-500">DeFi Simplified</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id)
                  if (isMobile) setSidebarOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === item.id
                    ? "bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/30"
                    : "text-gray-400 hover:bg-[#1a1a1a] hover:text-white"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>
      </aside>

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen && !isMobile ? "md:ml-64" : "md:ml-0"}`}>
        <header className="sticky top-0 z-30 bg-[#0B0B0B]/80 backdrop-blur-xl border-b border-[#1a1a1a]">
          <div className="px-4 md:px-6 py-4">
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="text-gray-400 hover:text-white hover:bg-[#1a1a1a]"
              >
                {sidebarOpen && !isMobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="gap-2 bg-[#1a1a1a] border-[#2a2a2a] hover:border-[#00ff88]/50 text-white"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00ff88] via-[#00ffaa] to-[#00ff55] flex items-center justify-center">
                      <User className="h-4 w-4 text-[#0B0B0B]" />
                    </div>
                    <div className="hidden sm:block text-left">
                      <p className="text-xs text-gray-400">Balance</p>
                      <p className="text-sm font-bold text-[#00ff88]">{balance}</p>
                    </div>
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64 bg-[#1a1a1a] border-[#2a2a2a]">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-2">
                      <p className="text-sm font-medium text-white">My Account</p>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-[#0B0B0B] border border-[#2a2a2a]">
                        <div>
                          <p className="text-xs text-gray-400">Total Balance</p>
                          <p className="text-lg font-bold text-[#00ff88]">{balance}</p>
                        </div>
                        <Wallet className="h-5 w-5 text-[#00ff88]" />
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-[#2a2a2a]" />
                  <DropdownMenuItem
                    className="font-mono text-xs cursor-pointer text-gray-300 hover:text-white focus:text-white"
                    onClick={copyAddress}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span>
                        {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                      </span>
                      {copied ? (
                        <Check className="h-3 w-3 text-[#00ff88]" />
                      ) : (
                        <Copy className="h-3 w-3 text-gray-400" />
                      )}
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-[#2a2a2a]" />
                  <DropdownMenuItem
                    className="text-red-400 focus:text-red-400 cursor-pointer"
                    onClick={() => (window.location.href = "/")}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        <main className="p-4 md:p-6">
          {activeTab === "create" && <CreateStrategyTab />}
          {activeTab === "active" && <ActiveStrategiesTab />}
          {activeTab === "history" && <HistoryTab />}
          {activeTab === "analytics" && <AnalyticsTab />}
        </main>
      </div>
    </div>
  )
}
