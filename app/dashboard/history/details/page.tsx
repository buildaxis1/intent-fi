"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
  Clock,
  Zap,
  DollarSign,
  AlertCircle,
  ArrowRight,
  Activity,
  Shield,
  RotateCcw,
} from "lucide-react"
import { useState } from "react"

const mockExecutions: Record<string, any> = {
  "1": {
    id: "1",
    intent: "Swap 100 USDC for PT-weETH and stake",
    status: "success",
    timestamp: "2025-01-15 14:32:18",
    protocol: "Pendle",
    tokens: ["USDC", "PT-weETH"],
    gasUsed: "0.0023 ETH",
    gasPrice: "25 gwei",
    value: "$102.45",
    txHash: "0x1234567890abcdef1234567890abcdef12345678",
    blockNumber: "18945632",
    steps: [
      {
        name: "Parse intent",
        status: "complete",
        duration: "0.8s",
        details: "Successfully parsed user intent and identified required actions",
        timestamp: "14:32:18",
      },
      {
        name: "Validate balances",
        status: "complete",
        duration: "1.2s",
        details: "Confirmed sufficient USDC balance (150 USDC available)",
        timestamp: "14:32:19",
      },
      {
        name: "Simulate transaction",
        status: "complete",
        duration: "2.1s",
        details: "Simulation successful. Expected output: 0.0234 PT-weETH",
        timestamp: "14:32:20",
      },
      {
        name: "Build transaction",
        status: "complete",
        duration: "1.5s",
        details: "Optimized route via Pendle router with 0.3% slippage tolerance",
        timestamp: "14:32:22",
      },
      {
        name: "Execute strategy",
        status: "complete",
        duration: "15.2s",
        details: "Transaction confirmed in block 18945632",
        timestamp: "14:32:37",
      },
    ],
    breakdown: [
      { label: "Input Amount", value: "100 USDC", highlight: false },
      { label: "Output Amount", value: "0.0234 PT-weETH", highlight: true },
      { label: "Exchange Rate", value: "1 USDC = 0.000234 PT-weETH", highlight: false },
      { label: "Price Impact", value: "0.12%", highlight: false },
      { label: "Slippage Tolerance", value: "0.3%", highlight: false },
      { label: "Network Fee", value: "0.0023 ETH ($5.75)", highlight: false },
    ],
    simulation: {
      expectedOutput: "0.0234 PT-weETH",
      actualOutput: "0.0234 PT-weETH",
      difference: "0%",
      gasEstimate: "0.0025 ETH",
      gasActual: "0.0023 ETH",
    },
    security: {
      contractVerified: true,
      auditStatus: "Audited by OpenZeppelin",
      riskLevel: "Low",
    },
  },
  "2": {
    id: "2",
    intent: "Provide liquidity to USDC/ETH pool",
    status: "success",
    timestamp: "2025-01-10 10:15:42",
    protocol: "Uniswap",
    tokens: ["USDC", "ETH"],
    gasUsed: "0.0045 ETH",
    gasPrice: "28 gwei",
    value: "$1,250.00",
    txHash: "0xabcdef1234567890abcdef1234567890abcdef12",
    blockNumber: "18942105",
    steps: [
      {
        name: "Parse intent",
        status: "complete",
        duration: "0.7s",
        details: "Identified liquidity provision to Uniswap V3 pool",
        timestamp: "10:15:42",
      },
      {
        name: "Validate balances",
        status: "complete",
        duration: "1.0s",
        details: "Confirmed sufficient USDC and ETH balances",
        timestamp: "10:15:43",
      },
      {
        name: "Simulate transaction",
        status: "complete",
        duration: "2.5s",
        details: "Simulation successful. Expected LP tokens: 125.5",
        timestamp: "10:15:44",
      },
      {
        name: "Build transaction",
        status: "complete",
        duration: "1.8s",
        details: "Optimized liquidity range: 1800-2200 USDC/ETH",
        timestamp: "10:15:46",
      },
      {
        name: "Execute strategy",
        status: "complete",
        duration: "18.5s",
        details: "Liquidity added successfully",
        timestamp: "10:16:05",
      },
    ],
    breakdown: [
      { label: "USDC Amount", value: "625 USDC", highlight: false },
      { label: "ETH Amount", value: "0.25 ETH", highlight: false },
      { label: "LP Tokens", value: "125.5", highlight: true },
      { label: "Pool Share", value: "0.08%", highlight: false },
      { label: "Price Range", value: "1800-2200 USDC/ETH", highlight: false },
      { label: "Network Fee", value: "0.0045 ETH ($11.25)", highlight: false },
    ],
    simulation: {
      expectedOutput: "125.5 LP Tokens",
      actualOutput: "125.5 LP Tokens",
      difference: "0%",
      gasEstimate: "0.0048 ETH",
      gasActual: "0.0045 ETH",
    },
    security: {
      contractVerified: true,
      auditStatus: "Audited by Trail of Bits",
      riskLevel: "Low",
    },
  },
  "3": {
    id: "3",
    intent: "Stake 10 ETH on Rocket Pool",
    status: "failed",
    timestamp: "2025-01-08 16:22:35",
    protocol: "Rocket Pool",
    tokens: ["ETH", "rETH"],
    gasUsed: "0 ETH",
    gasPrice: "30 gwei",
    value: "$0.00",
    txHash: null,
    blockNumber: null,
    errorReason: "Insufficient ETH balance. Required: 10 ETH, Available: 7.5 ETH",
    steps: [
      {
        name: "Parse intent",
        status: "complete",
        duration: "0.6s",
        details: "Identified Rocket Pool staking request for 10 ETH",
        timestamp: "16:22:35",
      },
      {
        name: "Validate balances",
        status: "failed",
        duration: "1.1s",
        details: "Insufficient ETH balance detected. Required: 10 ETH, Available: 7.5 ETH",
        timestamp: "16:22:36",
      },
    ],
    breakdown: [
      { label: "Required ETH", value: "10 ETH", highlight: true },
      { label: "Available ETH", value: "7.5 ETH", highlight: true },
      { label: "Deficit", value: "2.5 ETH ($6,250)", highlight: true },
      { label: "Expected rETH", value: "~9.85 rETH", highlight: false },
    ],
    simulation: {
      expectedOutput: "N/A",
      actualOutput: "N/A",
      difference: "N/A",
      gasEstimate: "0.0035 ETH",
      gasActual: "0 ETH",
    },
    security: {
      contractVerified: true,
      auditStatus: "Audited by Consensys Diligence",
      riskLevel: "Low",
    },
  },
}

export default function HistoryDetailsPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [copied, setCopied] = useState(false)

  const id = searchParams.get("id")

  // Handle both numeric IDs and exec- prefixed IDs
  const executionDetails = id && mockExecutions[id] ? mockExecutions[id] : mockExecutions["1"]

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const isSuccess = executionDetails.status === "success"

  return (
    <div className="container mx-auto px-4 py-4 md:py-8 max-w-6xl">
      <Button
        variant="ghost"
        onClick={() => router.push("/dashboard/history")}
        className="mb-4 md:mb-6 hover:bg-[#00ff88]/10 text-gray-400 hover:text-white text-sm"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to History
      </Button>

      <div className="space-y-4 md:space-y-6">
        <Card
          className={`p-4 md:p-8 border transition-all ${
            isSuccess ? "bg-[#1a1a1a] border-[#2a2a2a] hover:border-[#00ff88]/30" : "bg-red-500/5 border-red-500/30"
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 md:mb-6 gap-4">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge
                  className={
                    isSuccess
                      ? "bg-[#00ff88]/20 text-[#00ff88] border-[#00ff88]/30 text-xs"
                      : "bg-red-500/20 text-red-400 border-red-500/30 text-xs"
                  }
                >
                  {isSuccess ? "Success" : "Failed"}
                </Badge>
                <span className="text-xs md:text-sm text-gray-400 flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {executionDetails.timestamp}
                </span>
                <Badge variant="outline" className="text-xs border-[#2a2a2a] text-gray-400">
                  {executionDetails.protocol}
                </Badge>
              </div>
              <h1 className="text-xl md:text-2xl lg:text-3xl font-bold mb-2 text-white break-words">
                {executionDetails.intent}
              </h1>
              <p className="text-sm md:text-base text-gray-400 break-all">Execution ID: {executionDetails.id}</p>
            </div>
            <div
              className={`w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center flex-shrink-0 ${
                isSuccess ? "bg-[#00ff88]/20" : "bg-red-500/20"
              }`}
            >
              {isSuccess ? (
                <CheckCircle2 className="h-6 w-6 md:h-8 md:w-8 text-[#00ff88]" />
              ) : (
                <AlertCircle className="h-6 w-6 md:h-8 md:w-8 text-red-400" />
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
            <div className="p-3 md:p-6 rounded-lg bg-[#0B0B0B] border border-[#2a2a2a] hover:border-[#00ff88]/30 transition-all">
              <div className="flex items-center gap-1 md:gap-2 mb-1 md:mb-2">
                <DollarSign className="h-3 w-3 md:h-4 md:w-4 text-[#00ff88]" />
                <p className="text-xs md:text-sm text-gray-400">Value</p>
              </div>
              <p className="text-base md:text-xl lg:text-2xl font-bold text-white">{executionDetails.value}</p>
            </div>
            <div className="p-3 md:p-6 rounded-lg bg-[#0B0B0B] border border-[#2a2a2a] hover:border-[#00ff88]/30 transition-all">
              <div className="flex items-center gap-1 md:gap-2 mb-1 md:mb-2">
                <Zap className="h-3 w-3 md:h-4 md:w-4 text-[#00ff88]" />
                <p className="text-xs md:text-sm text-gray-400">Gas</p>
              </div>
              <p className="text-base md:text-xl lg:text-2xl font-bold text-white">{executionDetails.gasUsed}</p>
              <p className="text-xs text-gray-500 mt-0.5 md:mt-1">{executionDetails.gasPrice}</p>
            </div>
            <div className="p-3 md:p-6 rounded-lg bg-[#0B0B0B] border border-[#2a2a2a] hover:border-[#00ff88]/30 transition-all">
              <div className="flex items-center gap-1 md:gap-2 mb-1 md:mb-2">
                <Activity className="h-3 w-3 md:h-4 md:w-4 text-[#00ff88]" />
                <p className="text-xs md:text-sm text-gray-400">Steps</p>
              </div>
              <p className="text-base md:text-xl lg:text-2xl font-bold text-white">{executionDetails.steps.length}</p>
              <p className="text-xs text-gray-500 mt-0.5 md:mt-1">
                {executionDetails.steps.filter((s: any) => s.status === "complete").length} done
              </p>
            </div>
            <div className="p-3 md:p-6 rounded-lg bg-[#0B0B0B] border border-[#2a2a2a] hover:border-[#00ff88]/30 transition-all">
              <div className="flex items-center gap-1 md:gap-2 mb-1 md:mb-2">
                <Shield className="h-3 w-3 md:h-4 md:w-4 text-[#00ff88]" />
                <p className="text-xs md:text-sm text-gray-400">Risk</p>
              </div>
              <p className="text-base md:text-xl lg:text-2xl font-bold text-white">
                {executionDetails.security.riskLevel}
              </p>
            </div>
          </div>

          {!isSuccess && executionDetails.errorReason && (
            <div className="mt-4 md:mt-6 p-3 md:p-4 rounded-lg bg-red-500/10 border border-red-500/30">
              <div className="flex items-start gap-2 md:gap-3">
                <AlertCircle className="h-4 w-4 md:h-5 md:w-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-red-400 mb-1 text-sm md:text-base">Execution Failed</p>
                  <p className="text-xs md:text-sm text-gray-400 mb-3">{executionDetails.errorReason}</p>
                  <Button
                    size="sm"
                    className="bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30"
                    onClick={() => {
                      sessionStorage.setItem("retryIntent", executionDetails.intent)
                      router.push("/dashboard/create")
                    }}
                  >
                    <RotateCcw className="h-3 w-3 mr-2" />
                    Retry Strategy
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Card>

        {isSuccess && (
          <Card className="p-4 md:p-8 bg-[#1a1a1a] border-[#2a2a2a]">
            <h2 className="text-lg md:text-xl lg:text-2xl font-bold mb-4 md:mb-6 text-white">Simulation vs Actual</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="p-4 md:p-6 rounded-xl bg-[#00ff88]/5 border border-[#00ff88]/20">
                <p className="text-xs md:text-sm text-gray-400 mb-2 md:mb-3">Expected (Simulated)</p>
                <p className="text-xl md:text-2xl lg:text-3xl font-bold mb-3 md:mb-4 text-white">
                  {executionDetails.simulation.expectedOutput}
                </p>
                <div className="space-y-1 md:space-y-2 text-xs md:text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Gas Estimate</span>
                    <span className="font-medium text-white">{executionDetails.simulation.gasEstimate}</span>
                  </div>
                </div>
              </div>
              <div className="p-4 md:p-6 rounded-xl bg-[#00ff88]/10 border border-[#00ff88]/30">
                <p className="text-xs md:text-sm text-gray-400 mb-2 md:mb-3">Actual Output</p>
                <p className="text-xl md:text-2xl lg:text-3xl font-bold mb-3 md:mb-4 text-[#00ff88]">
                  {executionDetails.simulation.actualOutput}
                </p>
                <div className="space-y-1 md:space-y-2 text-xs md:text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Gas Used</span>
                    <span className="font-medium text-[#00ff88]">{executionDetails.simulation.gasActual}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Difference</span>
                    <span className="font-medium text-[#00ff88]">{executionDetails.simulation.difference}</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        <Card className="p-4 md:p-8 bg-[#1a1a1a] border-[#2a2a2a]">
          <h2 className="text-lg md:text-xl lg:text-2xl font-bold mb-4 md:mb-6 text-white">Execution Timeline</h2>
          <div className="relative space-y-3 md:space-y-4">
            <div className="absolute left-4 md:left-5 top-5 bottom-5 w-px bg-[#2a2a2a]" />

            {executionDetails.steps.map((step: any, index: number) => (
              <div
                key={index}
                className={`relative flex items-start gap-3 md:gap-4 p-3 md:p-5 rounded-xl bg-[#0B0B0B] border transition-all ${
                  step.status === "complete" ? "border-[#00ff88]/30 hover:border-[#00ff88]/50" : "border-red-500/30"
                }`}
              >
                <div
                  className={`relative z-10 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center border-2 flex-shrink-0 ${
                    step.status === "complete" ? "bg-[#00ff88]/20 border-[#00ff88]" : "bg-red-500/20 border-red-500"
                  }`}
                >
                  {step.status === "complete" ? (
                    <CheckCircle2 className="h-4 w-4 md:h-5 md:w-5 text-[#00ff88]" />
                  ) : (
                    <AlertCircle className="h-4 w-4 md:h-5 md:w-5 text-red-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2 gap-1 md:gap-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-sm md:text-base lg:text-lg text-white">{step.name}</p>
                      <Badge variant="outline" className="text-xs border-[#2a2a2a] text-gray-400">
                        {step.timestamp}
                      </Badge>
                    </div>
                    <Badge variant="outline" className="text-xs border-[#2a2a2a] text-gray-400 w-fit">
                      {step.duration}
                    </Badge>
                  </div>
                  <p className="text-xs md:text-sm text-gray-400 break-words">{step.details}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-4 md:p-8 bg-[#1a1a1a] border-[#2a2a2a]">
          <h2 className="text-lg md:text-xl lg:text-2xl font-bold mb-4 md:mb-6 text-white">Transaction Breakdown</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            {executionDetails.breakdown.map((item: any, index: number) => (
              <div
                key={index}
                className={`p-3 md:p-4 lg:p-6 rounded-lg border transition-all ${
                  item.highlight
                    ? "bg-[#00ff88]/10 border-[#00ff88]/30 hover:border-[#00ff88]/50"
                    : "bg-[#0B0B0B] border-[#2a2a2a] hover:border-[#00ff88]/30"
                }`}
              >
                <p className="text-xs md:text-sm text-gray-400 mb-1">{item.label}</p>
                <p
                  className={`text-sm md:text-base font-semibold break-words ${item.highlight ? "text-[#00ff88]" : "text-white"}`}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-4 md:p-8 bg-[#1a1a1a] border-[#2a2a2a]">
          <h2 className="text-lg md:text-xl lg:text-2xl font-bold mb-4 md:mb-6 text-white">Security Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            <div className="p-4 md:p-5 lg:p-6 rounded-xl bg-[#0B0B0B] border border-[#2a2a2a] hover:border-[#00ff88]/30 transition-all">
              <div className="flex items-center gap-2 mb-2 md:mb-3">
                <Shield className="h-4 w-4 md:h-5 md:w-5 text-[#00ff88]" />
                <p className="font-semibold text-sm md:text-base text-white">Contract Status</p>
              </div>
              <p className="text-xs md:text-sm text-gray-400">
                {executionDetails.security.contractVerified ? "✓ Verified" : "⚠ Unverified"}
              </p>
            </div>
            <div className="p-4 md:p-5 lg:p-6 rounded-xl bg-[#0B0B0B] border border-[#2a2a2a] hover:border-[#00ff88]/30 transition-all">
              <div className="flex items-center gap-2 mb-2 md:mb-3">
                <CheckCircle2 className="h-4 w-4 md:h-5 md:w-5 text-[#00ff88]" />
                <p className="font-semibold text-sm md:text-base text-white">Audit Status</p>
              </div>
              <p className="text-xs md:text-sm text-gray-400">{executionDetails.security.auditStatus}</p>
            </div>
            <div className="p-4 md:p-5 lg:p-6 rounded-xl bg-[#0B0B0B] border border-[#2a2a2a] hover:border-[#00ff88]/30 transition-all">
              <div className="flex items-center gap-2 mb-2 md:mb-3">
                <Activity className="h-4 w-4 md:h-5 md:w-5 text-[#00ff88]" />
                <p className="font-semibold text-sm md:text-base text-white">Risk Level</p>
              </div>
              <Badge
                variant={executionDetails.security.riskLevel === "Low" ? "default" : "outline"}
                className={
                  executionDetails.security.riskLevel === "Low"
                    ? "bg-[#00ff88]/20 text-[#00ff88] border-[#00ff88]/30 text-xs"
                    : "border-[#2a2a2a] text-gray-400 text-xs"
                }
              >
                {executionDetails.security.riskLevel}
              </Badge>
            </div>
          </div>
        </Card>

        {isSuccess && executionDetails.txHash && (
          <Card className="p-4 md:p-8 bg-[#1a1a1a] border-[#2a2a2a]">
            <h2 className="text-lg md:text-xl lg:text-2xl font-bold mb-4 md:mb-6 text-white">Transaction Details</h2>
            <div className="space-y-3 md:space-y-4">
              <div className="p-3 md:p-4 lg:p-6 rounded-lg bg-[#0B0B0B] border border-[#2a2a2a]">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs md:text-sm text-gray-400">Transaction Hash</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(executionDetails.txHash)}
                    className="h-7 md:h-8 hover:bg-[#00ff88]/10"
                  >
                    {copied ? <Check className="h-3 w-3 text-[#00ff88]" /> : <Copy className="h-3 w-3 text-gray-400" />}
                  </Button>
                </div>
                <p className="font-mono text-xs md:text-sm break-all text-white">{executionDetails.txHash}</p>
              </div>

              <div className="p-3 md:p-4 lg:p-6 rounded-lg bg-[#0B0B0B] border border-[#2a2a2a]">
                <p className="text-xs md:text-sm text-gray-400 mb-2">Block Number</p>
                <p className="font-mono text-xs md:text-sm text-white">#{executionDetails.blockNumber}</p>
              </div>

              <div className="flex flex-col md:flex-row gap-3">
                <Button className="flex-1 bg-[#00ff88] text-[#0B0B0B] hover:bg-[#00ffaa] text-sm">
                  <ExternalLink className="h-3 w-3 md:h-4 md:w-4 mr-2" />
                  View on Etherscan
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 bg-transparent hover:bg-[#00ff88]/10 border-[#2a2a2a] text-white text-sm"
                >
                  <ExternalLink className="h-3 w-3 md:h-4 md:w-4 mr-2" />
                  View on {executionDetails.protocol}
                </Button>
              </div>
            </div>
          </Card>
        )}

        <Card className="p-4 md:p-8 bg-[#1a1a1a] border-[#2a2a2a]">
          <h2 className="text-lg md:text-xl lg:text-2xl font-bold mb-4 md:mb-6 text-white">Tokens Involved</h2>
          <div className="flex flex-col md:flex-row gap-3 md:gap-4">
            {executionDetails.tokens.map((token: string, index: number) => (
              <div key={token} className="flex items-center gap-3">
                <div className="flex-1 p-4 md:p-6 rounded-xl bg-[#00ff88]/5 border border-[#00ff88]/20 hover:border-[#00ff88]/40 transition-all">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#00ff88]/20 flex items-center justify-center mb-2 md:mb-3">
                    <span className="text-base md:text-lg font-bold text-[#00ff88]">{token.slice(0, 2)}</span>
                  </div>
                  <p className="text-lg md:text-xl lg:text-2xl font-bold text-white">{token}</p>
                  <p className="text-xs md:text-sm text-gray-400 mt-1">ERC-20 Token</p>
                </div>
                {index < executionDetails.tokens.length - 1 && (
                  <ArrowRight className="h-5 w-5 md:h-6 md:w-6 text-[#00ff88] flex-shrink-0 rotate-90 md:rotate-0" />
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
