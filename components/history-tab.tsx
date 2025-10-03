"use client"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  RotateCcw,
  ExternalLink,
  AlertCircle,
  Filter,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"
import { useState, useMemo } from "react"

interface HistoryEntry {
  id: string
  intent: string
  steps: string[]
  result: "success" | "failed"
  timestamp: string
  errorReason?: string
  txHash?: string
  protocol?: string
  tokens?: string[]
  gasUsed?: string
  value?: string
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

const generateMockHistory = (): HistoryEntry[] => {
  const history: HistoryEntry[] = []
  for (let i = 1; i <= 47; i++) {
    const tokenPair = tokenPairs[Math.floor(Math.random() * tokenPairs.length)]
    const protocol = protocols[Math.floor(Math.random() * protocols.length)]
    const intentTemplate = intents[Math.floor(Math.random() * intents.length)]
    const amount = Math.floor(Math.random() * 1000) + 10
    const result = i % 3 === 0 ? "failed" : "success"

    const intent = intentTemplate
      .replace("{amount}", amount.toString())
      .replace("{token1}", tokenPair[0])
      .replace("{token2}", tokenPair[1])
      .replace("{protocol}", protocol)

    const value = result === "failed" ? undefined : `$${(Math.random() * 10000 + 100).toFixed(2)}`
    const timestamp = new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().replace("T", " ").slice(0, 16)

    history.push({
      id: `exec-${Date.now() - i * 24 * 60 * 60 * 1000}`,
      intent,
      steps:
        result === "success"
          ? ["Parse intent", "Validate balances", "Simulate transaction", "Execute strategy"]
          : ["Parse intent", "Validate balances", "Simulate transaction"],
      result,
      timestamp,
      errorReason:
        result === "failed"
          ? ["Insufficient balance", "Slippage tolerance exceeded", "Gas estimation failed", "Transaction reverted"][
              Math.floor(Math.random() * 4)
            ]
          : undefined,
      txHash: result === "success" ? `0x${Math.random().toString(16).slice(2, 42)}` : undefined,
      protocol,
      tokens: tokenPair,
      gasUsed: `${(Math.random() * 0.01).toFixed(4)} ETH`,
      value,
    })
  }
  return history
}

const mockHistory = generateMockHistory()

export function HistoryTab() {
  const [selectedToken, setSelectedToken] = useState<string>("All")
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(25)

  const allTokens = useMemo(() => {
    const tokens = new Set<string>()
    mockHistory.forEach((entry) => {
      entry.tokens?.forEach((token) => tokens.add(token))
    })
    return ["All", ...Array.from(tokens).sort()]
  }, [])

  const filteredHistory = useMemo(() => {
    if (selectedToken === "All") return mockHistory
    return mockHistory.filter((entry) => entry.tokens?.includes(selectedToken))
  }, [selectedToken])

  const totalPages = Math.ceil(filteredHistory.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedHistory = filteredHistory.slice(startIndex, endIndex)

  const handleTokenChange = (token: string) => {
    setSelectedToken(token)
    setCurrentPage(1)
  }

  const handleItemsPerPageChange = (items: number) => {
    setItemsPerPage(items)
    setCurrentPage(1)
  }

  const retryStrategy = (entry: HistoryEntry) => {
    sessionStorage.setItem("retryIntent", entry.intent)
    window.location.href = "/dashboard/create"
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">History</h2>
          <p className="text-sm md:text-base text-gray-400">View all your past strategy executions</p>
        </div>
        <div className="text-left md:text-right">
          <p className="text-sm text-gray-400">Total Executed</p>
          <p className="text-xl md:text-2xl font-bold text-[#00ff88]">{filteredHistory.length} strategies</p>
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
        {paginatedHistory.length === 0 ? (
          <div className="p-8 text-center text-gray-400">
            <p>No history found for {selectedToken}</p>
          </div>
        ) : (
          paginatedHistory.map((entry) => (
            <div
              key={entry.id}
              className={`p-4 md:p-6 rounded-lg border transition-all ${
                entry.result === "failed"
                  ? "bg-red-500/5 border-red-500/30"
                  : "bg-[#1a1a1a] border-[#2a2a2a] hover:border-[#00ff88]/50"
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge
                      className={
                        entry.result === "success"
                          ? "bg-[#00ff88]/20 text-[#00ff88] border-[#00ff88]/30"
                          : "bg-red-500/20 text-red-400 border-red-500/30"
                      }
                    >
                      {entry.result === "success" ? (
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                      ) : (
                        <XCircle className="h-3 w-3 mr-1" />
                      )}
                      {entry.result === "success" ? "Success" : "Failed"}
                    </Badge>
                    <span className="text-xs md:text-sm text-gray-500 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {entry.timestamp}
                    </span>
                    {entry.protocol && (
                      <Badge variant="outline" className="text-xs border-[#2a2a2a] text-gray-400">
                        {entry.protocol}
                      </Badge>
                    )}
                  </div>

                  <p className="text-base md:text-lg font-medium text-white break-words">{entry.intent}</p>

                  {entry.result === "failed" && entry.errorReason && (
                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30">
                      <p className="text-xs md:text-sm text-red-400 break-words">
                        <AlertCircle className="h-4 w-4 inline mr-2" />
                        {entry.errorReason}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center gap-4 text-xs md:text-sm flex-wrap">
                    {entry.tokens && (
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">Tokens:</span>
                        <div className="flex gap-1 flex-wrap">
                          {entry.tokens.map((token) => (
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
                    )}
                    {entry.gasUsed && (
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">Gas:</span>
                        <span className="font-medium text-white">{entry.gasUsed}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex md:flex-col justify-between md:text-right gap-4 md:space-y-2">
                  {entry.value && (
                    <div>
                      <p className="text-xs md:text-sm text-gray-400">Value</p>
                      <p
                        className={`text-lg md:text-xl font-bold ${entry.result === "failed" ? "text-red-400" : "text-white"}`}
                      >
                        {entry.value}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <Link href={`/dashboard/history/details?id=${entry.id}`} className="flex-1 md:flex-none">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full md:w-auto bg-transparent border-[#2a2a2a] text-gray-300 hover:text-white hover:border-[#00ff88]/50"
                  >
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </Link>
                {entry.result === "failed" && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 md:flex-none border-[#00ff88]/30 text-[#00ff88] hover:bg-[#00ff88]/10 bg-transparent"
                    onClick={() => retryStrategy(entry)}
                  >
                    <RotateCcw className="h-3 w-3 mr-1" />
                    Retry
                  </Button>
                )}
                {entry.result === "success" && entry.txHash && (
                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-[#1a1a1a]">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    Explorer
                  </Button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-[#2a2a2a]">
          <div className="text-sm text-gray-400">
            Showing {startIndex + 1}-{Math.min(endIndex, filteredHistory.length)} of {filteredHistory.length} entries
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
