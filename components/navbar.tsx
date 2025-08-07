"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Bookmark, Zap } from "lucide-react"

interface NavbarProps {
  currentView: "jobs" | "bookmarks"
  setCurrentView: (view: "jobs" | "bookmarks") => void
}

export function Navbar({ currentView, setCurrentView }: NavbarProps) {
  const bookmarkCount = JSON.parse(localStorage.getItem("skillmatch-bookmarks") || "[]").length

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                SkillMatch
              </h1>
              <p className="text-xs text-gray-500">AI Job Portal</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={currentView === "jobs" ? "default" : "ghost"}
              onClick={() => setCurrentView("jobs")}
              className="flex items-center gap-2"
            >
              <Briefcase className="h-4 w-4" />
              Jobs
            </Button>
            <Button
              variant={currentView === "bookmarks" ? "default" : "ghost"}
              onClick={() => setCurrentView("bookmarks")}
              className="flex items-center gap-2 relative"
            >
              <Bookmark className="h-4 w-4" />
              Bookmarks
              {bookmarkCount > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 min-w-5 text-xs">
                  {bookmarkCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
