import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Sun, Moon } from "lucide-react"

function getInitialTheme(): boolean {
  if (typeof window === "undefined") return false
  const savedTheme = localStorage.getItem("theme")
  if (savedTheme) return savedTheme === "dark"
  return window.matchMedia("(prefers-color-scheme: dark)").matches
}

export default function HomePage() {
  const navigate = useNavigate()
  const [isDark, setIsDark] = useState(() => {
    const initial = getInitialTheme()
    if (initial) {
      document.documentElement.classList.add("dark")
    }
    return initial
  })

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      navigate("/login")
    }
  }, [navigate])

  const toggleTheme = () => {
    const newDark = !isDark
    setIsDark(newDark)
    if (newDark) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-4 right-4">
        <Button
          variant="outline"
          size="icon"
          onClick={toggleTheme}
          className="rounded-full"
        >
          {isDark ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </Button>
      </div>
    </div>
  )
}
