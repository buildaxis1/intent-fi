"use client"

import { useState } from "react"
import { AuthModal } from "@/components/auth-modal"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function LoginPage() {
  const [open, setOpen] = useState(true)
  const router = useRouter()

  useEffect(() => {
    if (!open) {
      router.push("/")
    }
  }, [open, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <AuthModal open={open} onOpenChange={setOpen} />
    </div>
  )
}
