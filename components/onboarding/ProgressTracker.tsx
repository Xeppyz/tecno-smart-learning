'use client'

import { useEffect, useState } from 'react'

interface ProgressTrackerProps {
  sections: { key: string; label: string; href: string }[]
}

export function ProgressTracker({ sections }: ProgressTrackerProps) {
  const [visited, setVisited] = useState<string[]>([])

  useEffect(() => {
    const saved = localStorage.getItem('tsl-progress')
    if (saved) {
      try {
        setVisited(JSON.parse(saved))
      } catch {
        setVisited([])
      }
    }
  }, [])

  const progress = sections.length > 0 ? (visited.length / sections.length) * 100 : 0

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-primary text-lg">Tu Progreso</h3>
        <span className="text-sm font-semibold text-primary">
          {Math.round(progress)}%
        </span>
      </div>
      
      <div className="h-3 bg-muted rounded-full overflow-hidden mb-6">
        <div
          className="h-full bg-gradient-to-r from-primary via-blue-400 to-green-400 rounded-full progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {sections.map((section) => {
          const isVisited = visited.includes(section.key)
          return (
            <a
              key={section.key}
              href={section.href}
              className={`flex items-center gap-2 p-3 rounded-lg text-sm transition-all ${
                isVisited
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isVisited ? 'bg-green-500' : 'bg-muted-foreground/30'}`} />
              {section.label}
            </a>
          )
        })}
      </div>
    </div>
  )
}

// Helper to mark a section as visited
export function useTrackVisit(sectionKey: string) {
  useEffect(() => {
    const saved = localStorage.getItem('tsl-progress')
    let visited: string[] = []
    if (saved) {
      try {
        visited = JSON.parse(saved)
      } catch {
        visited = []
      }
    }
    if (!visited.includes(sectionKey)) {
      visited.push(sectionKey)
      localStorage.setItem('tsl-progress', JSON.stringify(visited))
    }
  }, [sectionKey])
}
