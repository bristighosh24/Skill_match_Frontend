"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { X, Plus, Code, Database, Palette, BarChart } from "lucide-react"

interface SkillSelectorProps {
  selectedSkills: string[]
  setSelectedSkills: (skills: string[]) => void
}

const skillCategories = {
  Frontend: [
    "React",
    "Vue.js",
    "Angular",
    "JavaScript",
    "TypeScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Next.js",
    "Svelte",
  ],
  Backend: ["Node.js", "Python", "Java", "C#", "PHP", "Ruby", "Go", "Rust", "Express.js", "Django"],
  Database: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Firebase", "Supabase", "GraphQL", "SQL"],
  DevOps: ["Docker", "Kubernetes", "AWS", "Azure", "GCP", "CI/CD", "Jenkins", "Terraform"],
  Design: ["Figma", "Adobe XD", "Sketch", "UI/UX", "Photoshop", "Illustrator"],
  Data: ["Machine Learning", "Data Analysis", "Python", "R", "TensorFlow", "PyTorch", "Pandas", "NumPy"],
}

const categoryIcons = {
  Frontend: Code,
  Backend: Database,
  Database: Database,
  DevOps: BarChart,
  Design: Palette,
  Data: BarChart,
}

export function SkillSelector({ selectedSkills, setSelectedSkills }: SkillSelectorProps) {
  const [customSkill, setCustomSkill] = useState("")
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const addSkill = (skill: string) => {
    if (!selectedSkills.includes(skill)) {
      setSelectedSkills([...selectedSkills, skill])
    }
  }

  const removeSkill = (skill: string) => {
    setSelectedSkills(selectedSkills.filter((s) => s !== skill))
  }

  const addCustomSkill = () => {
    if (customSkill.trim() && !selectedSkills.includes(customSkill.trim())) {
      setSelectedSkills([...selectedSkills, customSkill.trim()])
      setCustomSkill("")
    }
  }

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Your Skills</h2>
        <p className="text-gray-600">Choose the technologies and skills you're proficient in</p>
      </div>

      {/* Selected Skills */}
      {selectedSkills.length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Selected Skills ({selectedSkills.length})</h3>
          <div className="flex flex-wrap gap-2">
            {selectedSkills.map((skill) => (
              <Badge key={skill} variant="default" className="flex items-center gap-1 px-3 py-1">
                {skill}
                <button onClick={() => removeSkill(skill)} className="ml-1 hover:bg-white/20 rounded-full p-0.5">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Add Custom Skill */}
      <div className="mb-6">
        <div className="flex gap-2">
          <Input
            placeholder="Add a custom skill..."
            value={customSkill}
            onChange={(e) => setCustomSkill(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addCustomSkill()}
            className="flex-1"
          />
          <Button onClick={addCustomSkill} disabled={!customSkill.trim()}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Skill Categories */}
      <div className="space-y-4">
        {Object.entries(skillCategories).map(([category, skills]) => {
          const Icon = categoryIcons[category as keyof typeof categoryIcons]
          const isActive = activeCategory === category

          return (
            <div key={category} className="border rounded-lg">
              <button
                onClick={() => setActiveCategory(isActive ? null : category)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-gray-600" />
                  <span className="font-medium text-gray-900">{category}</span>
                  <Badge variant="secondary" className="text-xs">
                    {skills.length} skills
                  </Badge>
                </div>
                <div className="text-gray-400">{isActive ? "−" : "+"}</div>
              </button>

              {isActive && (
                <div className="px-4 pb-4 border-t bg-gray-50/50">
                  <div className="flex flex-wrap gap-2 pt-3">
                    {skills.map((skill) => (
                      <Button
                        key={skill}
                        variant={selectedSkills.includes(skill) ? "default" : "outline"}
                        size="sm"
                        onClick={() => (selectedSkills.includes(skill) ? removeSkill(skill) : addSkill(skill))}
                        className="text-xs"
                      >
                        {selectedSkills.includes(skill) ? (
                          <>
                            <X className="h-3 w-3 mr-1" />
                            {skill}
                          </>
                        ) : (
                          <>
                            <Plus className="h-3 w-3 mr-1" />
                            {skill}
                          </>
                        )}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
