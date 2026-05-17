import Link from 'next/link'
import { ExternalLink } from 'lucide-react'

interface LinkItem {
  label: string
  href: string
  isExternal?: boolean
  description?: string
}

interface LinkGroupProps {
  items: LinkItem[]
  title?: string
}

export function LinkGroup({ items, title }: LinkGroupProps) {
  return (
    <div>
      {title && (
        <h3 className="text-xl font-bold text-primary mb-4">{title}</h3>
      )}
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              target={item.isExternal ? '_blank' : undefined}
              rel={item.isExternal ? 'noopener noreferrer' : undefined}
              className="flex items-start gap-3 p-3 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-colors group"
            >
              <span className="mt-1 flex-shrink-0">
                {item.isExternal ? (
                  <ExternalLink className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <span className="text-lg">→</span>
                )}
              </span>
              <div>
                <span className="font-medium block group-hover:underline">
                  {item.label}
                  {item.isExternal && <span className="sr-only"> (enlace externo)</span>}
                </span>
                {item.description && (
                  <span className="text-sm text-muted-foreground block mt-1 group-hover:text-primary-foreground/80">
                    {item.description}
                  </span>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
