'use client'

import { HeroSection } from '@/components/onboarding/HeroSection'
import { ProgressTracker, useTrackVisit } from '@/components/onboarding/ProgressTracker'
import { PageNavigation } from '@/components/onboarding/PageNavigation'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Shield, Lock, Users, FileText, Wrench, GraduationCap } from 'lucide-react'

const sections = [
  { key: 'empresa', label: 'La Empresa', href: '/onboarding/empresa' },
  { key: 'equipo', label: 'Equipo de Seguridad', href: '/onboarding/equipo' },
  { key: 'procesos', label: 'Políticas', href: '/onboarding/procesos' },
  { key: 'recursos', label: 'Recursos', href: '/onboarding/recursos' },
  { key: 'evaluacion', label: 'Evaluación', href: '/onboarding/proximos-pasos' },
]

const modules = [
  {
    icon: <Shield className="h-8 w-8" />,
    title: 'Sobre TECNO SMART LEARNING',
    description: 'Conoce nuestra misión, visión y el compromiso con la seguridad digital',
    href: '/onboarding/empresa',
    color: 'from-blue-500/20 to-blue-600/10',
    borderColor: 'border-blue-500/30',
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: 'Equipo de Seguridad',
    description: 'Descubre los departamentos clave y sus roles en la protección digital',
    href: '/onboarding/equipo',
    color: 'from-indigo-500/20 to-indigo-600/10',
    borderColor: 'border-indigo-500/30',
  },
  {
    icon: <Lock className="h-8 w-8" />,
    title: 'Políticas y Protocolos',
    description: 'Aprende las buenas prácticas de seguridad informática y comunicación digital',
    href: '/onboarding/procesos',
    color: 'from-violet-500/20 to-violet-600/10',
    borderColor: 'border-violet-500/30',
  },
  {
    icon: <Wrench className="h-8 w-8" />,
    title: 'Recursos y Herramientas',
    description: 'Accede a herramientas de seguridad, videos de capacitación y documentación',
    href: '/onboarding/recursos',
    color: 'from-cyan-500/20 to-cyan-600/10',
    borderColor: 'border-cyan-500/30',
  },
  {
    icon: <GraduationCap className="h-8 w-8" />,
    title: 'Evaluación Final',
    description: 'Demuestra tus conocimientos con el quiz interactivo de seguridad',
    href: '/onboarding/proximos-pasos',
    color: 'from-amber-500/20 to-amber-600/10',
    borderColor: 'border-amber-500/30',
  },
  {
    icon: <FileText className="h-8 w-8" />,
    title: 'Distribución Digital',
    description: 'Materiales multimedia para redes sociales y capacitación corporativa',
    href: '/onboarding/recursos',
    color: 'from-emerald-500/20 to-emerald-600/10',
    borderColor: 'border-emerald-500/30',
  },
]

export default function OnboardingPage() {
  useTrackVisit('inicio')

  return (
    <div>
      <HeroSection
        title="Bienvenido a TECNO SMART LEARNING"
        subtitle="Campaña multimedia educativa para capacitar nuevos colaboradores en Buenas Prácticas de Seguridad Informática y Comunicación Digital. Navega por cada módulo de forma interactiva."
        imageSrc="/images/onboarding/hero-portada.jpg"
        imageAlt="Capacitación en seguridad informática"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/onboarding/empresa">
            <Button size="lg" className="w-full sm:w-auto gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-600/20">
              <Shield className="h-4 w-4" />
              Comienza el recorrido
            </Button>
          </Link>
          <Link href="/onboarding/proximos-pasos">
            <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2">
              <GraduationCap className="h-4 w-4" />
              Ir al Quiz
            </Button>
          </Link>
        </div>
      </HeroSection>

      {/* Progress Tracker */}
      <section className="py-8">
        <ProgressTracker sections={sections} />
      </section>

      {/* Modules Grid */}
      <section className="py-12 border-t border-border">
        <h2 className="text-3xl font-bold text-primary mb-3 text-center">
          Módulos de Aprendizaje
        </h2>
        <p className="text-muted-foreground text-center mb-10 max-w-2xl mx-auto">
          Completa cada módulo para dominar las buenas prácticas de seguridad informática. Tu progreso se guarda automáticamente.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((item, index) => (
            <Link key={index} href={item.href}>
              <div
                className={`bg-gradient-to-br ${item.color} border ${item.borderColor} rounded-xl p-6 text-center hover:shadow-xl hover:shadow-primary/10 transition-all hover:-translate-y-2 cursor-pointer group h-full opacity-0 animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-4 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-gradient-to-r from-primary/10 to-blue-600/5 rounded-xl p-8 text-center border border-primary/20">
        <h2 className="text-3xl font-bold text-primary mb-4">
          ¿Listo para proteger tu entorno digital?
        </h2>
        <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
          Navega a través de los módulos usando el menú lateral. Al finalizar, completa la evaluación para obtener tu certificado.
        </p>
        <Link href="/onboarding/empresa">
          <Button size="lg" className="gap-2">
            Comenzar el Primer Módulo
            <Shield className="h-4 w-4" />
          </Button>
        </Link>
      </section>

      <PageNavigation currentPath="/onboarding" />
    </div>
  )
}
