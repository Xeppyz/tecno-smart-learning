'use client'

import { useState } from 'react'

interface FlipCardProps {
  frontIcon: string
  frontTitle: string
  frontDescription: string
  backTitle: string
  backContent: string
  backItems?: string[]
  className?: string
}

export function FlipCard({
  frontIcon,
  frontTitle,
  frontDescription,
  backTitle,
  backContent,
  backItems,
  className = '',
}: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div
      className={`flip-card h-64 cursor-pointer ${isFlipped ? 'flipped' : ''} ${className}`}
      onClick={() => setIsFlipped(!isFlipped)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && setIsFlipped(!isFlipped)}
      aria-label={`${frontTitle} - clic para ver más detalles`}
    >
      <div className="flip-card-inner relative w-full h-full">
        {/* Front */}
        <div className="flip-card-front absolute inset-0 bg-card border border-border rounded-xl p-6 flex flex-col items-center justify-center text-center">
          <div className="text-4xl mb-3">{frontIcon}</div>
          <h3 className="text-lg font-bold text-primary mb-2">{frontTitle}</h3>
          <p className="text-sm text-muted-foreground">{frontDescription}</p>
          <p className="text-xs text-primary/60 mt-3 font-medium">Clic para más info →</p>
        </div>

        {/* Back */}
        <div className="flip-card-back absolute inset-0 bg-gradient-to-br from-primary to-blue-700 border border-primary/30 rounded-xl p-6 flex flex-col justify-center text-white">
          <h3 className="text-lg font-bold mb-3">{backTitle}</h3>
          <p className="text-sm opacity-90 mb-3">{backContent}</p>
          {backItems && (
            <ul className="text-xs space-y-1 opacity-80">
              {backItems.map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span>•</span>
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
