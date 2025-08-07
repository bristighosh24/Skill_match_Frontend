"use client"

import { JobCard } from "./job-card"
import { Badge } from "@/components/ui/badge"
import { Bookmark } from "lucide-react"
import type { Job } from "@/app/page"

interface BookmarkListProps {
  bookmarkedJobs: Job[]
  selectedSkills: string[]
  calculateMatchScore: (jobSkills: string[], userSkills: string[]) => number
  onToggleBookmark: (jobId: number) => void
}

export function BookmarkList({
  bookmarkedJobs,
  selectedSkills,
  calculateMatchScore,
  onToggleBookmark,
}: BookmarkListProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Bookmarked Jobs</h1>
        <p className="text-gray-600">Keep track of jobs you're interested in</p>
      </div>

      {bookmarkedJobs.length > 0 ? (
        <>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Saved Jobs</h2>
            <Badge variant="secondary" className="text-sm">
              {bookmarkedJobs.length} jobs saved
            </Badge>
          </div>
          <div className="grid gap-6">
            {bookmarkedJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                matchScore={calculateMatchScore(job.requiredSkills, selectedSkills)}
                isBookmarked={true}
                onToggleBookmark={() => onToggleBookmark(job.id)}
                selectedSkills={selectedSkills}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Bookmark className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No bookmarked jobs yet</h3>
          <p className="text-gray-600">Start browsing jobs and bookmark the ones you're interested in</p>
        </div>
      )}
    </div>
  )
}
