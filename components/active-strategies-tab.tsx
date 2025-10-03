"use client"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Play,
  Eye,
  MoreVertical,
  Pause,
  Filter,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"
import { useState, useMemo } from "react"

interface Strategy {
  id: string
  intent: string
  protocol: string
  tokens: string[]
  status: "running" | "staked" | "failed"
  value: string
  apy?: string
  startDate: string
  txHash: string
  gasUsed: string
  failureReason?: string
}

const protocols = [
  "Pendle",
  "Uniswap",
  "Lido",
  "Rocket Pool",
  "Curve",
  "Aave",
  "Compound",
  "MakerDAO",
  "Balancer",
  "Yearn",
]
const tokenPairs = [
  ["USDC", "PT-weETH"],
  ["USDC", "ETH"],
  ["ETH", "rETH"],
  ["ETH", "stETH"],
  ["DAI", "USDC"],
  ["WBTC", "ETH"],
  ["USDT", "DAI"],
  ["LINK", "ETH"],
  ["UNI", "ETH"],
  ["AAVE", "ETH"],
]
const intents = [
  "Swap {amount} {token1} for {token2} and stake",
  "Provide liquidity to {token1}/{token2} pool",
  "Stake {amount} {token1} on {protocol}",
  "Swap {amount} {token1} for {token2} on {protocol}",
  "Deposit {amount} {token1} into {protocol} vault",
]

const generateMockStrategies = (): Strategy[] => {
  const strategies: Strategy[] = []
  for (let i = 1; i <= 47; i++) {
    const tokenPair = tokenPairs[Math.floor(Math.random() * tokenPairs.length)]
    const protocol = protocols[Math.floor(Math.random() * protocols.length)]
    const intentTemplate = intents[Math.floor(Math.random() * intents.length)]
    const amount = Math.floor(Math.random() * 1000) + 10
    const status = i % 3 === 0 ? "failed" : i % 2 === 0 ? "staked" : "running"

    const intent = intentTemplate
      .replace("{amount}", amount.toString())
      .replace("{token1}", tokenPair[0])
      .replace("{token2}", tokenPair[1])
      .replace("{protocol}", protocol)

    const value = status === "failed" ? "$0.00" : `$${(Math.random() * 10000 + 100).toFixed(2)}`
    const apy = status !== "failed" ? `${(Math.random() * 15 + 2).toFixed(1)}%` : undefined

    strategies.push({
      id: i.toString(),
      intent,
      protocol,
      tokens: tokenPair,
      status,
      value,
      apy,
      startDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      txHash: status !== "failed" ? `0x${Math.random().toString(16).slice(2, 42)}` : "0x",
      gasUsed: `${(Math.random() * 0.01).toFixed(4)} ETH`,
      failureReason:
        status === "failed"
          ? ["Insufficient balance", "Slippage tolerance exceeded", "Gas estimation failed", "Transaction reverted"][
              Math.floor(Math.random() * 4)
            ]
          : undefined,
    })
  }
  return strategies
}

const mockStrategies = generateMockStrategies()

export function ActiveStrategiesTab() {
  const [selectedToken, setSelectedToken] = useState<string>("All")
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(25)

  const allTokens = useMemo(() => {
    const tokens = new Set<string>()
    mockStrategies.forEach((strategy) => {
      strategy.tokens.forEach((token) => tokens.add(token))
    })
    return ["All", ...Array.from(tokens).sort()]
  }, [])

  const filteredStrategies = useMemo(() => {
    if (selectedToken === "All") return mockStrategies
    return mockStrategies.filter((strategy) => strategy.tokens.includes(selectedToken))
  }, [selectedToken])

  const totalPages = Math.ceil(filteredStrategies.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedStrategies = filteredStrategies.slice(startIndex, endIndex)

  const handleTokenChange = (token: string) => {
    setSelectedToken(token)
    setCurrentPage(1)
  }

  const handleItemsPerPageChange = (items: number) => {
    setItemsPerPage(items)
    setCurrentPage(1)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Active Strategies</h2>
          <p className="text-sm md:text-base text-gray-400">Monitor your running DeFi strategies</p>
        </div>
        <div className="text-left md:text-right">
          <p className="text-sm text-gray-400">Total Strategies</p>
          <p className="text-xl md:text-2xl font-bold text-[#00ff88]">{filteredStrategies.length}</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Filter className="h-4 w-4" />
            <span>Filter by token:</span>
          </div>
          <div className="flex gap-2 flex-wrap">
            {allTokens.map((token) => (
              <Button
                key={token}
                variant="outline"
                size="sm"
                onClick={() => handleTokenChange(token)}
                className={`text-xs transition-all ${
                  selectedToken === token
                    ? "bg-[#00ff88]/20 border-[#00ff88] text-[#00ff88]"
                    : "bg-transparent border-[#2a2a2a] text-gray-400 hover:text-white hover:border-[#00ff88]/50"
                }`}
              >
                {token}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-400">Show:</span>
          {[25, 50, 100, 200].map((count) => (
            <Button
              key={count}
              variant="outline"
              size="sm"
              onClick={() => handleItemsPerPageChange(count)}
              className={`text-xs transition-all ${
                itemsPerPage === count
                  ? "bg-[#00ff88]/20 border-[#00ff88] text-[#00ff88]"
                  : "bg-transparent border-[#2a2a2a] text-gray-400 hover:text-white hover:border-[#00ff88]/50"
              }`}
            >
              {count}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid gap-4">
        {paginatedStrategies.length === 0 ? (
          <div className="p-8 text-center text-gray-400">
            <p>No strategies found for {selectedToken}</p>
          </div>
        ) : (
          paginatedStrategies.map((strategy) => (
            <div
              key={strategy.id}
              className={`p-4 md:p-6 rounded-lg border transition-all ${
                strategy.status === "failed"
                  ? "bg-red-500/5 border-red-500/30"
                  : "bg-[#1a1a1a] border-[#2a2a2a] hover:border-[#00ff88]/50"
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge
                      variant={strategy.status === "failed" ? "destructive" : "default"}
                      className={
                        strategy.status === "running"
                          ? "bg-[#00ff88]/20 text-[#00ff88] border-[#00ff88]/30"
                          : strategy.status === "staked"
                            ? "bg-[#00ff88]/10 text-[#00ff88] border-[#00ff88]/20"
                            : "bg-red-500/20 text-red-400 border-red-500/30"
                      }
                    >
                      {strategy.status === "running" && <Play className="h-3 w-3 mr-1" />}
                      {strategy.status === "staked" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                      {strategy.status === "failed" && <AlertCircle className="h-3 w-3 mr-1" />}
                      {strategy.status.charAt(0).toUpperCase() + strategy.status.slice(1)}
                    </Badge>
                    <span className="text-xs md:text-sm text-gray-500">Started {strategy.startDate}</span>
                  </div>

                  <p className="text-base md:text-lg font-medium text-white break-words">{strategy.intent}</p>

                  {strategy.status === "failed" && strategy.failureReason && (
                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30">
                      <p className="text-xs md:text-sm text-red-400 break-words">
                        <AlertCircle className="h-4 w-4 inline mr-2" />
                        {strategy.failureReason}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center gap-4 text-xs md:text-sm flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400">Protocol:</span>
                      <span className="font-medium text-white">{strategy.protocol}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400">Tokens:</span>
                      <div className="flex gap-1 flex-wrap">
                        {strategy.tokens.map((token) => (
                          <Badge
                            key={token}
                            variant="outline"
                            className="text-xs bg-[#0B0B0B] border-[#2a2a2a] text-gray-300"
                          >
                            {token}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex md:flex-col justify-between md:text-right gap-4 md:space-y-2">
                  <div>
                    <p className="text-xs md:text-sm text-gray-400">Value</p>
                    <p
                      className={`text-lg md:text-xl font-bold ${strategy.status === "failed" ? "text-red-400" : "text-white"}`}
                    >
                      {strategy.value}
                    </p>
                  </div>
                  {strategy.apy && (
                    <div className="flex items-center gap-1 text-[#00ff88] md:justify-end">
                      <TrendingUp className="h-4 w-4" />
                      <span className="text-xs md:text-sm font-medium">{strategy.apy} APY</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <Link href={`/dashboard/active-strategies/details?id=${strategy.id}`} className="flex-1 md:flex-none">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full md:w-auto bg-transparent border-[#2a2a2a] text-gray-300 hover:text-white hover:border-[#00ff88]/50"
                  >
                    <Eye className="h-3 w-3 mr-1" />
                    Details
                  </Button>
                </Link>
                {strategy.status !== "failed" && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-transparent border-[#2a2a2a] text-gray-300 hover:text-white"
                      >
                        <MoreVertical className="h-3 w-3" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-[#1a1a1a] border-[#2a2a2a]">
                      <DropdownMenuItem className="text-gray-300 hover:text-white">
                        <Pause className="h-3 w-3 mr-2" />
                        Pause Strategy
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-red-400">
                        <AlertCircle className="h-3 w-3 mr-2" />
                        Stop & Withdraw
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-[#2a2a2a]">
          <div className="text-sm text-gray-400">
            Showing {startIndex + 1}-{Math.min(endIndex, filteredStrategies.length)} of {filteredStrategies.length}{" "}
            strategies
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="bg-transparent border-[#2a2a2a] text-gray-300 hover:text-white hover:border-[#00ff88]/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div className="flex gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum
                if (totalPages <= 5) {
                  pageNum = i + 1
                } else if (currentPage <= 3) {
                  pageNum = i + 1
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i
                } else {
                  pageNum = currentPage - 2 + i
                }

                return (
                  <Button
                    key={pageNum}
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-8 h-8 p-0 text-xs transition-all ${
                      currentPage === pageNum
                        ? "bg-[#00ff88]/20 border-[#00ff88] text-[#00ff88]"
                        : "bg-transparent border-[#2a2a2a] text-gray-400 hover:text-white hover:border-[#00ff88]/50"
                    }`}
                  >
                    {pageNum}
                  </Button>
                )
              })}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="bg-transparent border-[#2a2a2a] text-gray-300 hover:text-white hover:border-[#00ff88]/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
