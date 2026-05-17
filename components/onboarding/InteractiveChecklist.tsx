'use client'

import { useState, useEffect } from 'react'
import { CheckCircle2, Circle } from 'lucide-react'

interface ChecklistItem {
  id: string
  label: string
  description?: string
}

interface InteractiveChecklistProps {
  items: ChecklistItem[]
  storageKey: string
  title?: string
}

export function InteractiveChecklist({ items, storageKey, title }: InteractiveChecklistProps) {
  const [checked, setChecked] = useState<string[]>([])

  useEffect(() => {
    const saved = localStorage.getItem(storageKey)
    if (saved) {
      try {
        setChecked(JSON.parse(saved))
      } catch {
        setChecked([])
      }
    }
  }, [storageKey])

  const toggleItem = (id: string) => {
    setChecked(prev => {
      const next = prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
      localStorage.setItem(storageKey, JSON.stringify(next))
      return next
    })
  }

  const progress = items.length > 0 ? (checked.length / items.length) * 100 : 0

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      {title && (
        <h3 className="text-xl font-bold text-primary mb-4">{title}</h3>
      )}

      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-muted-foreground">Progreso</span>
          <span className="font-semibold text-primary">{checked.length}/{items.length}</span>
        </div>
        <div className="h-2.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-blue-400 rounded-full progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Items */}
      <div className="space-y-2">
        {items.map((item) => {
          const isChecked = checked.includes(item.id)
          return (
            <button
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className={`checklist-item w-full flex items-start gap-3 p-4 rounded-lg text-left border transition-all ${
                isChecked
                  ? 'checked border-primary/30 bg-primary/5'
                  : 'border-transparent hover:bg-muted'
              }`}
            >
              {isChecked ? (
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              ) : (
                <Circle className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
              )}
              <div>
                <span className={`font-medium block checklist-text ${isChecked ? 'text-primary' : 'text-foreground'}`}>
                  {item.label}
                </span>
                {item.description && (
                  <span className="text-sm text-muted-foreground block mt-1">
                    {item.description}
                  </span>
                )}
              </div>
            </button>
          )
        })}
      </div>

      {progress === 100 && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-center animate-scale-in">
          <p className="text-green-700 font-semibold">🎉 ¡Completaste todos los ítems!</p>
        </div>
      )}
    </div>
  )
}
