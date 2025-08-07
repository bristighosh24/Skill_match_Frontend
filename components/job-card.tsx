"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Bookmark, MapPin, Clock, DollarSign, Building, CheckCircle } from "lucide-react"
import type { Job } from "@/app/page"

interface JobCardProps {
  job: Job
  matchScore: number
  isBookmarked: boolean
  onToggleBookmark: () => void
  selectedSkills: string[]
}

export function JobCard({ job, matchScore, isBookmarked, onToggleBookmark, selectedSkills }: JobCardProps) {
  const getMatchColor = (score: number) => {
    if (score >= 80) return "bg-green-500"
    if (score >= 60) return "bg-yellow-500"
    if (score >= 40) return "bg-orange-500"
    return "bg-red-500"
  }

  const getMatchBadgeColor = (score: number) => {
    if (score >= 80) return "bg-green-100 text-green-800 border-green-200"
    if (score >= 60) return "bg-yellow-100 text-yellow-800 border-yellow-200"
    if (score >= 40) return "bg-orange-100 text-orange-800 border-orange-200"
    return "bg-red-100 text-red-800 border-red-200"
  }

  const matchingSkills = job.requiredSkills.filter((skill) =>
    selectedSkills.some(
      (userSkill) =>
        userSkill.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(userSkill.toLowerCase()),
    ),
  )

  return (
    <Card className="hover:shadow-lg transition-all duration-200 border-l-4 border-l-blue-500">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
              {selectedSkills.length > 0 && (
                <Badge className={`${getMatchBadgeColor(matchScore)} border`}>{matchScore}% match</Badge>
              )}
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
              <div className="flex items-center gap-1">
                <Building className="h-4 w-4" />
                {job.company}
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {job.location}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {job.type}
              </div>
              <div className="flex items-center gap-1">
                <DollarSign className="h-4 w-4" />
                {job.salary}
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleBookmark}
            className={`${isBookmarked ? "text-blue-600" : "text-gray-400"} hover:text-blue-600`}
          >
            <Bookmark className={`h-5 w-5 ${isBookmarked ? "fill-current" : ""}`} />
          </Button>
        </div>

        {/* Match Score Bar */}
        {selectedSkills.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-gray-600">Skill Match</span>
              <span className="font-medium">{matchScore}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${getMatchColor(matchScore)}`}
                style={{ width: `${matchScore}%` }}
              />
            </div>
          </div>
        )}
      </CardHeader>

      <CardContent>
        <p className="text-gray-700 mb-4 line-clamp-2">{job.description}</p>

        {/* Required Skills */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Required Skills</h4>
          <div className="flex flex-wrap gap-2">
            {job.requiredSkills.map((skill) => {
              const isMatching = matchingSkills.includes(skill)
              return (
                <Badge
                  key={skill}
                  variant={isMatching ? "default" : "secondary"}
                  className={`text-xs ${isMatching ? "bg-green-100 text-green-800 border-green-200" : ""}`}
                >
                  {isMatching && <CheckCircle className="h-3 w-3 mr-1" />}
                  {skill}
                </Badge>
              )
            })}
          </div>
        </div>

        {/* Job Details */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span>{job.experience}</span>
            {job.remote && (
              <Badge variant="outline" className="text-xs">
                Remote OK
              </Badge>
            )}
          </div>
          <Button
            size="sm"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            Apply Now
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
