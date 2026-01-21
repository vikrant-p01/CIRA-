"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { LogOut, Menu, X, Globe } from "lucide-react"
import { useState } from "react"
import { useUser } from "@/context/user-context"
import { useLanguage } from "@/context/language-context"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [showLanguageMenu, setShowLanguageMenu] = useState(false)
  const router = useRouter()
  const { user, logout, isAuthenticated } = useUser()
  const { language, setLanguage, t } = useLanguage()

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <nav className="bg-card border-b border-border shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">C</span>
            </div>
            <span className="font-bold text-xl text-foreground hidden sm:inline">CIRA</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6 items-center">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              {t("home")}
            </Link>
            <Link href="/report" className="text-foreground hover:text-primary transition-colors">
              {t("reportIssue")}
            </Link>
            <Link href="/complaints" className="text-foreground hover:text-primary transition-colors">
              {t("viewComplaints")}
            </Link>

            <div className="relative">
              <button
                onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                className="flex items-center gap-2 text-foreground hover:text-primary transition-colors px-3 py-2 border border-border rounded-lg"
              >
                <Globe size={18} />
                <span className="text-sm font-semibold uppercase">{language}</span>
              </button>
              {showLanguageMenu && (
                <div className="absolute top-full mt-2 right-0 bg-card border border-border rounded-lg shadow-lg z-50">
                  <button
                    onClick={() => {
                      setLanguage("en")
                      setShowLanguageMenu(false)
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-muted transition-colors"
                  >
                    English
                  </button>
                  <button
                    onClick={() => {
                      setLanguage("hi")
                      setShowLanguageMenu(false)
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-muted transition-colors"
                  >
                    हिन्दी
                  </button>
                  <button
                    onClick={() => {
                      setLanguage("mr")
                      setShowLanguageMenu(false)
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-muted transition-colors"
                  >
                    मराठी
                  </button>
                </div>
              )}
            </div>

            {!isAuthenticated ? (
              <Link
                href="/login"
                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
              >
                {t("login")}
              </Link>
            ) : (
              <>
                <div className="flex items-center gap-3 pl-6 border-l border-border">
                  <div className="text-sm">
                    <p className="font-semibold text-foreground">{user?.name}</p>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-foreground hover:text-destructive transition-colors ml-4"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 space-y-3 pb-4">
            <Link href="/" className="block text-foreground hover:text-primary">
              {t("home")}
            </Link>
            <Link href="/report" className="block text-foreground hover:text-primary">
              {t("reportIssue")}
            </Link>
            <Link href="/complaints" className="block text-foreground hover:text-primary">
              {t("viewComplaints")}
            </Link>

            <div className="border-t border-border pt-3 mt-3">
              <p className="text-sm font-semibold text-muted-foreground mb-2">{t("language")}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setLanguage("en")}
                  className={`px-3 py-1 rounded text-sm ${language === "en" ? "bg-primary text-primary-foreground" : "bg-muted"}`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage("hi")}
                  className={`px-3 py-1 rounded text-sm ${language === "hi" ? "bg-primary text-primary-foreground" : "bg-muted"}`}
                >
                  HI
                </button>
                <button
                  onClick={() => setLanguage("mr")}
                  className={`px-3 py-1 rounded text-sm ${language === "mr" ? "bg-primary text-primary-foreground" : "bg-muted"}`}
                >
                  MR
                </button>
              </div>
            </div>

            {!isAuthenticated ? (
              <Link
                href="/login"
                className="block bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 text-center"
              >
                {t("login")}
              </Link>
            ) : (
              <>
                <div className="p-3 bg-muted rounded-lg mb-3">
                  <p className="font-semibold text-foreground">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 text-foreground hover:text-destructive"
                >
                  <LogOut size={20} /> {t("logout")}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
