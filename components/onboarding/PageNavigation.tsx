import Link from 'next/link'
import { ArrowRight, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

const sectionOrder = [
  { href: '/onboarding', label: 'Inicio' },
  { href: '/onboarding/empresa', label: 'La Empresa' },
  { href: '/onboarding/equipo', label: 'Equipo de Seguridad' },
  { href: '/onboarding/procesos', label: 'Políticas y Protocolos' },
  { href: '/onboarding/recursos', label: 'Recursos' },
  { href: '/onboarding/proximos-pasos', label: 'Evaluación' },
]

interface PageNavigationProps {
  currentPath: string
}

export function PageNavigation({ currentPath }: PageNavigationProps) {
  const currentIndex = sectionOrder.findIndex(s => s.href === currentPath)
  const prev = currentIndex > 0 ? sectionOrder[currentIndex - 1] : null
  const next = currentIndex < sectionOrder.length - 1 ? sectionOrder[currentIndex + 1] : null

  return (
    <div className="mt-16 pt-8 border-t border-border">
      <div className="flex items-center justify-between gap-4">
        {prev ? (
          <Link href={prev.href} className="group">
            <Button variant="outline" size="lg" className="gap-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              <span className="hidden sm:inline">{prev.label}</span>
              <span className="sm:hidden">Anterior</span>
            </Button>
          </Link>
        ) : (
          <div />
        )}

        {/* Progress dots */}
        <div className="hidden sm:flex items-center gap-2">
          {sectionOrder.map((section, i) => (
            <Link
              key={section.href}
              href={section.href}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === currentIndex
                  ? 'bg-primary scale-125'
                  : i < currentIndex
                  ? 'bg-primary/40'
                  : 'bg-muted-foreground/20'
              }`}
              title={section.label}
            />
          ))}
        </div>

        {next ? (
          <Link href={next.href} className="group">
            <Button size="lg" className="gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg shadow-blue-600/20">
              <span className="hidden sm:inline">{next.label}</span>
              <span className="sm:hidden">Siguiente</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        ) : (
          <Link href="/onboarding">
            <Button variant="outline" size="lg" className="gap-2">
              Volver al Inicio
            </Button>
          </Link>
        )}
      </div>
    </div>
  )
}
