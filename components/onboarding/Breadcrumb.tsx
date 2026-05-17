'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight } from 'lucide-react'

const breadcrumbLabels: Record<string, string> = {
  '/onboarding': 'Inicio',
  '/onboarding/empresa': 'La Empresa',
  '/onboarding/equipo': 'Equipo de Seguridad',
  '/onboarding/procesos': 'Políticas y Protocolos',
  '/onboarding/recursos': 'Recursos',
  '/onboarding/proximos-pasos': 'Evaluación',
}

export function Breadcrumb() {
  const pathname = usePathname()
  
  if (!pathname.startsWith('/onboarding')) {
    return null
  }

  const parts = pathname.split('/').filter(Boolean)
  const breadcrumbs = [
    { label: 'Inicio', href: '/onboarding' },
    ...parts.slice(1).map((part, index) => ({
      label: breadcrumbLabels[`/onboarding/${parts.slice(1, index + 2).join('/')}`] || part,
      href: `/onboarding/${parts.slice(1, index + 2).join('/')}`,
    })),
  ]

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex items-center gap-2 text-sm">
        {breadcrumbs.map((crumb, index) => (
          <li key={crumb.href} className="flex items-center gap-2">
            {index > 0 && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
            {pathname === crumb.href ? (
              <span className="text-primary font-medium" aria-current="page">
                {crumb.label}
              </span>
            ) : (
              <Link href={crumb.href} className="text-muted-foreground hover:text-foreground transition-colors">
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
