"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { SkillSelector } from "@/components/skill-selector"
import { JobCard } from "@/components/job-card"
import { BookmarkList } from "@/components/bookmark-list"
import { jobsData } from "@/data/jobs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Briefcase, Users, MapPin } from "lucide-react"

export interface Job {
  id: number
  title: string
  company: string
  location: string
  type: string
  salary: string
  description: string
  requiredSkills: string[]
  experience: string
  remote: boolean
}

export default function SkillMatchPortal() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [currentView, setCurrentView] = useState<"jobs" | "bookmarks">("jobs")
  const [bookmarkedJobs, setBookmarkedJobs] = useState<number[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [locationFilter, setLocationFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [minMatchScore, setMinMatchScore] = useState([0])
  const [showFilters, setShowFilters] = useState(false)

  // Load bookmarks from localStorage on mount
  useEffect(() => {
    const savedBookmarks = localStorage.getItem("skillmatch-bookmarks")
    if (savedBookmarks) {
      setBookmarkedJobs(JSON.parse(savedBookmarks))
    }
  }, [])

  // Save bookmarks to localStorage whenever bookmarkedJobs changes
  useEffect(() => {
    localStorage.setItem("skillmatch-bookmarks", JSON.stringify(bookmarkedJobs))
  }, [bookmarkedJobs])

  // Calculate match score for a job
  const calculateMatchScore = (jobSkills: string[], userSkills: string[]): number => {
    if (userSkills.length === 0) return 0
    const matchingSkills = jobSkills.filter((skill) =>
      userSkills.some(
        (userSkill) =>
          userSkill.toLowerCase().includes(skill.toLowerCase()) ||
          skill.toLowerCase().includes(userSkill.toLowerCase()),
      ),
    )
    return Math.round((matchingSkills.length / jobSkills.length) * 100)
  }

  // Filter and sort jobs
  const getFilteredJobs = () => {
    const filtered = jobsData.filter((job) => {
      const matchScore = calculateMatchScore(job.requiredSkills, selectedSkills)
      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesLocation = locationFilter === "all" || job.location === locationFilter
      const matchesType = typeFilter === "all" || job.type === typeFilter
      const matchesScore = matchScore >= minMatchScore[0]

      return matchesSearch && matchesLocation && matchesType && matchesScore
    })

    // Sort by match score if skills are selected
    if (selectedSkills.length > 0) {
      filtered.sort((a, b) => {
        const scoreA = calculateMatchScore(a.requiredSkills, selectedSkills)
        const scoreB = calculateMatchScore(b.requiredSkills, selectedSkills)
        return scoreB - scoreA
      })
    }

    return filtered
  }

  const toggleBookmark = (jobId: number) => {
    setBookmarkedJobs((prev) => (prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]))
  }

  const filteredJobs = getFilteredJobs()
  const bookmarkedJobsData = jobsData.filter((job) => bookmarkedJobs.includes(job.id))

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />

      <main className="container mx-auto px-4 py-8">
        {currentView === "jobs" ? (
          <>
            {/* Hero Section */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                Find Your Perfect Job Match
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Select your skills and discover job opportunities tailored just for you with our AI-powered matching
                system
              </p>
            </div>

            {/* Skill Selector */}
            <div className="mb-8">
              <SkillSelector selectedSkills={selectedSkills} setSelectedSkills={setSelectedSkills} />
            </div>

            {/* Stats Bar */}
            {selectedSkills.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-white rounded-lg p-4 shadow-sm border">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-blue-600" />
                    <span className="text-sm text-gray-600">Total Jobs</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{filteredJobs.length}</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-gray-600">Skills Selected</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{selectedSkills.length}</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-purple-600" />
                    <span className="text-sm text-gray-600">Bookmarked</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{bookmarkedJobs.length}</p>
                </div>
              </div>
            )}

            {/* Search and Filters */}
            <div className="bg-white rounded-lg p-6 shadow-sm border mb-8">
              <div className="flex flex-col md:flex-row gap-4 mb-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search jobs or companies..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2"
                >
                  <Filter className="h-4 w-4" />
                  Filters
                </Button>
              </div>

              {showFilters && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Location</label>
                    <Select value={locationFilter} onValueChange={setLocationFilter}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Locations</SelectItem>
                        <SelectItem value="San Francisco">San Francisco</SelectItem>
                        <SelectItem value="New York">New York</SelectItem>
                        <SelectItem value="Remote">Remote</SelectItem>
                        <SelectItem value="London">London</SelectItem>
                        <SelectItem value="Berlin">Berlin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Job Type</label>
                    <Select value={typeFilter} onValueChange={setTypeFilter}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="Full-time">Full-time</SelectItem>
                        <SelectItem value="Part-time">Part-time</SelectItem>
                        <SelectItem value="Contract">Contract</SelectItem>
                        <SelectItem value="Freelance">Freelance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Min Match Score: {minMatchScore[0]}%</label>
                    <Slider
                      value={minMatchScore}
                      onValueChange={setMinMatchScore}
                      max={100}
                      step={10}
                      className="mt-2"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Job Results */}
            <div className="space-y-6">
              {filteredJobs.length > 0 ? (
                <>
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {selectedSkills.length > 0 ? "Recommended Jobs" : "All Jobs"}
                    </h2>
                    <Badge variant="secondary" className="text-sm">
                      {filteredJobs.length} jobs found
                    </Badge>
                  </div>
                  <div className="grid gap-6">
                    {filteredJobs.map((job) => (
                      <JobCard
                        key={job.id}
                        job={job}
                        matchScore={calculateMatchScore(job.requiredSkills, selectedSkills)}
                        isBookmarked={bookmarkedJobs.includes(job.id)}
                        onToggleBookmark={() => toggleBookmark(job.id)}
                        selectedSkills={selectedSkills}
                      />
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <Briefcase className="h-16 w-16 mx-auto" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No jobs found</h3>
                  <p className="text-gray-600">Try adjusting your filters or selecting different skills</p>
                </div>
              )}
            </div>
          </>
        ) : (
          <BookmarkList
            bookmarkedJobs={bookmarkedJobsData}
            selectedSkills={selectedSkills}
            calculateMatchScore={calculateMatchScore}
            onToggleBookmark={toggleBookmark}
          />
        )}
      </main>
    </div>
  )
}
