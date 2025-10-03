"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, AlertCircle, CheckCircle2, Loader2, Send, ExternalLink } from "lucide-react"
import { User } from "lucide-react"
import Link from "next/link"

type StrategyStatus = "idle" | "processing" | "success" | "error"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
  executionId?: string
}

interface StrategyStep {
  id: string
  label: string
  status: "pending" | "processing" | "complete" | "error"
  details?: string
}

export function CreateStrategyTab() {
  const [intent, setIntent] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [status, setStatus] = useState<StrategyStatus>("idle")
  const [steps, setSteps] = useState<StrategyStep[]>([])
  const [errorMessage, setErrorMessage] = useState("")
  const [suggestedFix, setSuggestedFix] = useState("")
  const [executionCount, setExecutionCount] = useState(0)

  useEffect(() => {
    const retryIntent = sessionStorage.getItem("retryIntent")
    if (retryIntent) {
      setIntent(retryIntent)
      sessionStorage.removeItem("retryIntent")

      setTimeout(() => {
        const userMessage: Message = {
          id: `msg-${Date.now()}`,
          type: "user",
          content: retryIntent,
          timestamp: new Date(),
        }
        setMessages([userMessage])
        setIntent("")
        processStrategy(retryIntent)
      }, 500)
    }
  }, [])

  const exampleIntents = [
    "Swap 100 USDC for PT-weETH and stake",
    "Sweep wallet balances to ETH",
    "Provide liquidity to USDC/ETH pool on Uniswap",
    "Stake 5 ETH on Lido and receive stETH",
  ]

  const processStrategy = async (strategyIntent: string) => {
    setStatus("processing")
    setErrorMessage("")
    setSuggestedFix("")

    const currentCount = executionCount + 1
    setExecutionCount(currentCount)

    const mockSteps: StrategyStep[] = [
      { id: "1", label: "Parsing intent", status: "pending", details: "Understanding your request..." },
      { id: "2", label: "Validating balances", status: "pending", details: "Checking wallet balances..." },
      { id: "3", label: "Simulating transaction", status: "pending", details: "Running simulation on-chain..." },
      { id: "4", label: "Building transaction", status: "pending", details: "Constructing optimal route..." },
      { id: "5", label: "Executing strategy", status: "pending", details: "Broadcasting to network..." },
    ]

    setSteps(mockSteps)

    const assistantMessage: Message = {
      id: `msg-${Date.now() + 1}`,
      type: "assistant",
      content: "Processing your strategy...",
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, assistantMessage])

    const shouldFail = currentCount % 3 === 0

    for (let i = 0; i < mockSteps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 600))

      setSteps((prev) =>
        prev.map((step, idx) => {
          if (idx === i) return { ...step, status: "processing" }
          return step
        }),
      )

      await new Promise((resolve) => setTimeout(resolve, 1500))

      if (shouldFail && i === 1) {
        setSteps((prev) =>
          prev.map((step, idx) => {
            if (idx === i) return { ...step, status: "error" }
            return step
          }),
        )
        setStatus("error")
        const error = "Insufficient USDC balance"
        const fix = "You need at least 100 USDC to execute this strategy. Current balance: 45 USDC"
        setErrorMessage(error)
        setSuggestedFix(fix)

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMessage.id ? { ...msg, content: `❌ Strategy failed: ${error}\n\n💡 ${fix}` } : msg,
          ),
        )
        return
      }

      setSteps((prev) =>
        prev.map((step, idx) => {
          if (idx === i) return { ...step, status: "complete" }
          return step
        }),
      )
    }

    setStatus("success")
    const newExecutionId = `exec-${Date.now()}`

    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === assistantMessage.id
          ? {
              ...msg,
              content: `✅ Strategy executed successfully! Your transaction has been confirmed on-chain.`,
              executionId: newExecutionId,
            }
          : msg,
      ),
    )
  }

  const handleSubmit = async () => {
    if (!intent.trim()) return

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      type: "user",
      content: intent,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])

    const currentIntent = intent
    setIntent("")

    await processStrategy(currentIntent)
  }

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-120px)] flex flex-col">
      {messages.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center space-y-6 px-4">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-[#00ff88] via-[#00ffaa] to-[#00ff55] mb-4">
              <Sparkles className="h-8 w-8 md:h-10 md:w-10 text-[#0B0B0B]" />
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-white">What would you like to do?</h2>
            <p className="text-base md:text-lg text-gray-400 max-w-2xl px-4">
              Describe your DeFi strategy in plain English. I'll handle the complexity.
            </p>
          </div>

          <div className="w-full max-w-3xl space-y-3 px-4">
            <p className="text-sm text-gray-500 text-center">Try these examples:</p>
            <div className="grid gap-3">
              {exampleIntents.map((example, idx) => (
                <button
                  key={example}
                  onClick={() => setIntent(example)}
                  className="text-left p-3 md:p-4 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#00ff88]/50 transition-all text-sm text-gray-300 hover:text-white"
                >
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-4 w-4 text-[#00ff88] flex-shrink-0" />
                    <span className="break-words">{example}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-6 pb-6 px-2 md:px-0">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-2 md:gap-4 ${message.type === "user" ? "justify-end" : "justify-start"}`}
            >
              {message.type === "assistant" && (
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-[#00ff88] via-[#00ffaa] to-[#00ff55] flex items-center justify-center flex-shrink-0">
                  <Sparkles className="h-4 w-4 md:h-5 md:w-5 text-[#0B0B0B]" />
                </div>
              )}
              <div
                className={`max-w-[85%] md:max-w-3xl p-3 md:p-4 rounded-lg text-sm md:text-base ${
                  message.type === "user"
                    ? "bg-[#00ff88]/10 border border-[#00ff88]/30 text-white"
                    : "bg-[#1a1a1a] border border-[#2a2a2a] text-gray-300"
                }`}
              >
                <p className="whitespace-pre-wrap break-words">{message.content}</p>
                {message.type === "assistant" && message.executionId && (
                  <Link href={`/dashboard/details/${message.executionId}`}>
                    <Button className="mt-4 bg-[#00ff88] text-[#0B0B0B] hover:bg-[#00ffaa] w-full text-sm md:text-base">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                  </Link>
                )}
              </div>
              {message.type === "user" && (
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#2a2a2a] flex items-center justify-center flex-shrink-0">
                  <User className="h-4 w-4 md:h-5 md:w-5 text-gray-400" />
                </div>
              )}
            </div>
          ))}

          {steps.length > 0 && (
            <div className="max-w-3xl mx-auto space-y-4 p-4 md:p-6 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a]">
              {steps.map((step, index) => (
                <div
                  key={step.id}
                  className="flex items-start gap-3 md:gap-4 p-3 md:p-4 rounded-lg bg-[#0B0B0B] border border-[#2a2a2a] transition-all"
                  style={{
                    opacity: step.status === "pending" ? 0.4 : 1,
                    borderColor: step.status === "processing" ? "#00ff88" : "#2a2a2a",
                  }}
                >
                  <div className="flex-shrink-0 mt-1">
                    {step.status === "pending" && (
                      <div className="w-6 h-6 md:w-8 md:h-8 rounded-full border-2 border-[#2a2a2a] flex items-center justify-center text-gray-500 text-xs md:text-sm font-medium">
                        {index + 1}
                      </div>
                    )}
                    {step.status === "processing" && (
                      <div className="w-6 h-6 md:w-8 md:h-8 rounded-full border-2 border-[#00ff88] flex items-center justify-center">
                        <Loader2 className="h-3 w-3 md:h-4 md:w-4 text-[#00ff88] animate-spin" />
                      </div>
                    )}
                    {step.status === "complete" && (
                      <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-[#00ff88]/20 flex items-center justify-center border-2 border-[#00ff88]">
                        <CheckCircle2 className="h-4 w-4 md:h-5 md:w-5 text-[#00ff88]" />
                      </div>
                    )}
                    {step.status === "error" && (
                      <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-red-500/20 flex items-center justify-center border-2 border-red-500">
                        <AlertCircle className="h-4 w-4 md:h-5 md:w-5 text-red-500" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className={`font-medium text-sm md:text-base ${step.status === "error" ? "text-red-400" : step.status === "complete" ? "text-[#00ff88]" : "text-white"}`}
                    >
                      {step.label}
                    </p>
                    {step.details && (
                      <p className="text-xs md:text-sm text-gray-400 mt-1 break-words">{step.details}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="border-t border-[#1a1a1a] pt-4 px-2 md:px-0">
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <Textarea
              placeholder="Describe your DeFi strategy..."
              value={intent}
              onChange={(e) => setIntent(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  handleSubmit()
                }
              }}
              className="min-h-[60px] pr-12 bg-[#1a1a1a] border-[#2a2a2a] focus:border-[#00ff88] text-white resize-none text-sm md:text-base"
              disabled={status === "processing"}
            />
            <Button
              onClick={handleSubmit}
              disabled={!intent.trim() || status === "processing"}
              size="icon"
              className="absolute right-2 bottom-2 bg-[#00ff88] text-[#0B0B0B] hover:bg-[#00ffaa] disabled:opacity-50 h-8 w-8 md:h-10 md:w-10"
            >
              <Send className="h-3 w-3 md:h-4 md:w-4" />
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center hidden md:block">
            Press Enter to send, Shift + Enter for new line
          </p>
        </div>
      </div>
    </div>
  )
}
