"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, DollarSign, Target, Activity, ArrowUpRight, Zap } from "lucide-react"
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  Line,
  LineChart,
  CartesianGrid,
  Area,
  AreaChart,
  PieChart,
  Pie,
} from "recharts"

const protocolData = [
  { name: "Lido", value: 12500.0, color: "#00ff88", percentage: 87.2, apy: 4.2 },
  { name: "Uniswap", value: 1250.0, color: "#00ffaa", percentage: 8.7, apy: 12.5 },
  { name: "Pendle", value: 450.0, color: "#00ff55", percentage: 3.1, apy: 18.3 },
  { name: "Aave", value: 102.45, color: "#00ffc8", percentage: 0.7, apy: 3.8 },
  { name: "Curve", value: 45.2, color: "#00ffdd", percentage: 0.3, apy: 5.2 },
]

const performanceData = [
  { date: "Jan 1", value: 12450, profit: 0 },
  { date: "Jan 5", value: 12890, profit: 440 },
  { date: "Jan 10", value: 13120, profit: 670 },
  { date: "Jan 15", value: 13852, profit: 1402 },
  { date: "Jan 20", value: 14302, profit: 1852 },
]

const topStrategies = [
  { name: "Lido ETH Staking", returns: "+$2,500", percentage: "+25%", apy: "4.2%", trend: "up", volume: "$12,500" },
  {
    name: "Uniswap LP USDC/ETH",
    returns: "+$250",
    percentage: "+8.2%",
    apy: "12.5%",
    trend: "up",
    volume: "$1,250",
  },
  { name: "Pendle PT-weETH", returns: "+$52", percentage: "+12.5%", apy: "18.3%", trend: "up", volume: "$450" },
  { name: "Aave USDC Lending", returns: "+$12", percentage: "+2.8%", apy: "3.8%", trend: "up", volume: "$102" },
]

const activityData = [
  { day: "Mon", transactions: 12, volume: 2400 },
  { day: "Tue", transactions: 19, volume: 3200 },
  { day: "Wed", transactions: 15, volume: 2800 },
  { day: "Thu", transactions: 25, volume: 4100 },
  { day: "Fri", transactions: 22, volume: 3800 },
  { day: "Sat", transactions: 18, volume: 3200 },
  { day: "Sun", transactions: 14, volume: 2600 },
]

const gasData = [
  { time: "00:00", gas: 25 },
  { time: "04:00", gas: 18 },
  { time: "08:00", gas: 32 },
  { time: "12:00", gas: 45 },
  { time: "16:00", gas: 38 },
  { time: "20:00", gas: 28 },
]

export function AnalyticsTab() {
  const totalValue = protocolData.reduce((sum, item) => sum + item.value, 0)
  const totalProfit = performanceData[performanceData.length - 1].profit
  const profitPercentage = ((totalProfit / performanceData[0].value) * 100).toFixed(2)
  const avgApy = (protocolData.reduce((sum, p) => sum + p.apy * p.percentage, 0) / 100).toFixed(2)
  const weeklyTransactions = activityData.reduce((sum, d) => sum + d.transactions, 0)

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Analytics</h2>
          <p className="text-sm md:text-base text-gray-400">Track your DeFi performance and strategy success</p>
        </div>
        <div className="text-left md:text-right">
          <p className="text-sm text-gray-400">Last Updated</p>
          <p className="text-base font-medium text-white">Just now</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <div className="p-4 md:p-6 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#00ff88]/50 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#00ff88]/20 flex items-center justify-center">
              <DollarSign className="h-5 w-5 md:h-6 md:w-6 text-[#00ff88]" />
            </div>
            <div className="flex items-center gap-1 text-[#00ff88] text-xs md:text-sm font-medium">
              <ArrowUpRight className="h-3 w-3 md:h-4 md:w-4" />
              <span>+{profitPercentage}%</span>
            </div>
          </div>
          <p className="text-xs md:text-sm text-gray-400 mb-1">Total Value</p>
          <p className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-1">${totalValue.toLocaleString()}</p>
          <p className="text-xs text-[#00ff88]">+${totalProfit.toLocaleString()} profit</p>
        </div>

        <div className="p-4 md:p-6 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#00ff88]/50 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#00ff88]/20 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 md:h-6 md:w-6 text-[#00ff88]" />
            </div>
            <Zap className="h-4 w-4 md:h-5 md:w-5 text-[#00ff88] animate-pulse" />
          </div>
          <p className="text-xs md:text-sm text-gray-400 mb-1">Avg APY</p>
          <p className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-1">{avgApy}%</p>
          <p className="text-xs text-gray-400">Weighted average</p>
        </div>

        <div className="p-4 md:p-6 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#00ff88]/50 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#00ff88]/20 flex items-center justify-center">
              <Activity className="h-5 w-5 md:h-6 md:w-6 text-[#00ff88]" />
            </div>
            <div className="text-xs text-gray-400">This week</div>
          </div>
          <p className="text-xs md:text-sm text-gray-400 mb-1">Transactions</p>
          <p className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-1">{weeklyTransactions}</p>
          <p className="text-xs text-[#00ff88]">+12% from last week</p>
        </div>

        <div className="p-4 md:p-6 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#00ff88]/50 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#00ff88]/20 flex items-center justify-center">
              <Target className="h-5 w-5 md:h-6 md:w-6 text-[#00ff88]" />
            </div>
            <Badge className="text-xs bg-[#00ff88]/20 text-[#00ff88] border-[#00ff88]/30">97.2%</Badge>
          </div>
          <p className="text-xs md:text-sm text-gray-400 mb-1">Success Rate</p>
          <p className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-1">35/36</p>
          <p className="text-xs text-gray-400">strategies executed</p>
        </div>
      </div>

      <Card className="p-4 md:p-6 bg-[#1a1a1a] border-[#2a2a2a]">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <div>
            <h3 className="text-xl md:text-2xl font-bold mb-1 text-white">Portfolio Performance</h3>
            <p className="text-xs md:text-sm text-gray-400">Your total value over time</p>
          </div>
          <div className="text-left md:text-right">
            <p className="text-xs md:text-sm text-gray-400">Total Profit</p>
            <p className="text-xl md:text-2xl font-bold text-[#00ff88]">+${totalProfit.toLocaleString()}</p>
          </div>
        </div>
        <div className="h-64 md:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00ff88" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00ff88" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="date" stroke="#666" style={{ fontSize: "12px" }} />
              <YAxis
                stroke="#666"
                style={{ fontSize: "12px" }}
                tickFormatter={(value) => `$${(value / 1000).toFixed(1)}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a1a",
                  border: "1px solid #00ff88",
                  borderRadius: "8px",
                  color: "#fff",
                }}
                formatter={(value: number, name: string) => [
                  name === "value" ? `$${value.toLocaleString()}` : `+$${value}`,
                  name === "value" ? "Portfolio Value" : "Profit",
                ]}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#00ff88"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorValue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-4 md:gap-6">
        <Card className="p-4 md:p-6 bg-[#1a1a1a] border-[#2a2a2a]">
          <h3 className="text-xl font-bold mb-6 text-white">Protocol Distribution</h3>
          <div className="h-80 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={protocolData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {protocolData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #333",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, "Value"]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-6">
            {protocolData.map((protocol) => (
              <div
                key={protocol.name}
                className="flex items-center justify-between p-3 rounded-lg bg-background border border-border hover:border-primary/30 transition-all"
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: protocol.color }} />
                  <div>
                    <p className="text-sm font-medium">{protocol.name}</p>
                    <p className="text-xs text-muted-foreground">{protocol.apy}% APY</p>
                  </div>
                </div>
                <p className="text-xs font-medium text-primary">{protocol.percentage}%</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-4 md:p-6 bg-[#1a1a1a] border-[#2a2a2a]">
          <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-6 text-white">Top Performing Strategies</h3>
          <div className="space-y-3">
            {topStrategies.map((strategy, index) => (
              <div
                key={strategy.name}
                className="p-4 rounded-lg bg-[#0B0B0B] border border-[#2a2a2a] hover:border-[#00ff88]/50 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="font-semibold text-sm md:text-base text-white">{strategy.name}</p>
                  <div className="flex items-center gap-1 text-[#00ff88] font-bold text-sm">
                    <ArrowUpRight className="h-3 w-3 md:h-4 md:w-4" />
                    <span>{strategy.percentage}</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 md:gap-4 text-xs md:text-sm">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Returns</p>
                    <p className="font-medium text-[#00ff88]">{strategy.returns}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">APY</p>
                    <p className="font-medium text-white">{strategy.apy}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Volume</p>
                    <p className="font-medium text-white">{strategy.volume}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 md:gap-6">
        <Card className="p-4 md:p-6 bg-[#1a1a1a] border-[#2a2a2a]">
          <h3 className="text-xl font-bold mb-6 text-white">Weekly Activity</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="day" stroke="#666" style={{ fontSize: "12px" }} />
                <YAxis stroke="#666" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #333",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Bar dataKey="transactions" fill="#00ff88" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-4 md:p-6 bg-[#1a1a1a] border-[#2a2a2a]">
          <h3 className="text-xl font-bold mb-6 text-white">Gas Price Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={gasData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="time" stroke="#666" style={{ fontSize: "12px" }} />
                <YAxis stroke="#666" style={{ fontSize: "12px" }} tickFormatter={(value) => `${value} gwei`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #333",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                  formatter={(value: number) => [`${value} gwei`, "Gas Price"]}
                />
                <Line type="monotone" dataKey="gas" stroke="#00ffaa" strokeWidth={3} dot={{ fill: "#00ffaa", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  )
}
