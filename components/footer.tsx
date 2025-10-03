import Link from "next/link"
import { Github, FileText, Users } from "lucide-react"

export function Footer() {
  const links = [
    { label: "Docs", href: "/docs", icon: FileText },
    { label: "GitHub", href: "https://github.com", icon: Github },
    { label: "Community", href: "/community", icon: Users },
    { label: "Terms", href: "/terms", icon: null },
  ]

  return (
    <footer className="border-t border-border py-12">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary via-[#00ffaa] to-[#00ff55]" />
              <span className="text-xl font-bold">IntentFi</span>
            </div>

            {/* Links */}
            <nav className="flex items-center gap-6 flex-wrap justify-center">
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.icon && <link.icon className="h-4 w-4" />}
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Copyright */}
            <p className="text-sm text-muted-foreground">© 2025 IntentFi. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
