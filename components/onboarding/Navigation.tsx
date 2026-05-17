'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X, Shield } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

const navItems = [
  { href: '/onboarding', label: 'Inicio', icon: '🏠' },
  { href: '/onboarding/empresa', label: 'La Empresa', icon: '🏢' },
  { href: '/onboarding/equipo', label: 'Equipo de Seguridad', icon: '🛡️' },
  { href: '/onboarding/procesos', label: 'Políticas y Protocolos', icon: '📋' },
  { href: '/onboarding/recursos', label: 'Recursos', icon: '🔧' },
  { href: '/onboarding/proximos-pasos', label: 'Evaluación', icon: '🎯' },
]

export function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Mobile Header */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-[#0f1f3d]/95 backdrop-blur-xl border-b border-white/10 md:hidden">
        <div className="flex items-center justify-between p-4">
          <Link href="/" className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-blue-400" />
            <span className="font-bold text-white text-sm">TECNO SMART LEARNING</span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="text-white hover:bg-white/10"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <nav className="border-t border-white/10 bg-[#0f1f3d]/98 backdrop-blur-xl">
            <ul className="flex flex-col">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block px-4 py-3 text-sm font-medium border-b border-white/5 transition-colors ${
                      pathname === item.href
                        ? 'bg-blue-600 text-white'
                        : 'text-blue-100 hover:bg-white/10'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="mr-2">{item.icon}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      {/* Desktop Sidebar */}
      <aside
        className="hidden md:fixed md:left-0 md:top-0 md:h-screen md:w-64 md:bg-[#0a1628] md:border-r md:border-white/10 md:overflow-y-auto md:flex md:flex-col md:z-40"
        aria-label="Navegación principal"
      >
        {/* Logo area */}
        <div className="p-5 border-b border-white/10">
          <Link href="/" className="block">
            <div className="bg-white rounded-lg p-2 mb-3 inline-block">
              <Image
                src="/images/ucen-logo.svg"
                alt="UCEN"
                width={140}
                height={35}
                className="h-8 w-auto"
              />
            </div>
          </Link>
          <div className="flex items-center gap-2 mb-1">
            <Shield className="h-4 w-4 text-blue-400" />
            <h1 className="text-sm font-bold text-white">TECNO SMART LEARNING</h1>
          </div>
          <p className="text-[11px] text-blue-300/50">
            Seguridad Informática y Comunicación Digital
          </p>
        </div>

        <nav className="flex-1 p-3">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    pathname === item.href
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                      : 'text-blue-200/70 hover:bg-white/8 hover:text-white'
                  }`}
                  aria-current={pathname === item.href ? 'page' : undefined}
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-white/10">
          <p className="text-[10px] text-blue-300/30 text-center">
            © 2025 TECNO SMART LEARNING — UCEN
          </p>
        </div>
      </aside>
    </>
  )
}
