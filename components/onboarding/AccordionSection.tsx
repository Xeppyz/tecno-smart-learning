'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface AccordionItem {
  title: string
  content: string
  icon?: string
}

interface AccordionSectionProps {
  items: AccordionItem[]
  title?: string
  allowMultiple?: boolean
}

export function AccordionSection({ items, title, allowMultiple = false }: AccordionSectionProps) {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    if (allowMultiple) {
      setOpenItems(prev =>
        prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
      )
    } else {
      setOpenItems(prev =>
        prev.includes(index) ? [] : [index]
      )
    }
  }

  return (
    <div>
      {title && (
        <h3 className="text-2xl font-bold text-primary mb-6">{title}</h3>
      )}
      <div className="space-y-3">
        {items.map((item, index) => {
          const isOpen = openItems.includes(index)
          return (
            <div
              key={index}
              className={`border border-border rounded-xl overflow-hidden transition-all duration-300 ${
                isOpen ? 'shadow-lg shadow-primary/10' : 'hover:shadow-md'
              }`}
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full flex items-center justify-between p-5 text-left bg-card hover:bg-muted/50 transition-colors"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-3">
                  {item.icon && <span className="text-2xl">{item.icon}</span>}
                  <span className="font-semibold text-foreground">{item.title}</span>
                </div>
                <ChevronDown
                  className={`h-5 w-5 text-muted-foreground transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-5 pt-0 bg-card">
                  <div className="pt-3 border-t border-border">
                    <p className="text-muted-foreground leading-relaxed">{item.content}</p>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
