'use client'

import { HeroSection } from '@/components/onboarding/HeroSection'
import { AnimatedCounter } from '@/components/onboarding/AnimatedCounter'
import { useTrackVisit } from '@/components/onboarding/ProgressTracker'
import { TextImageCard } from '@/components/onboarding/TextImageCard'
import { LinkGroup } from '@/components/onboarding/LinkGroup'
import { PageNavigation } from '@/components/onboarding/PageNavigation'

export default function EmpresaPage() {
  useTrackVisit('empresa')

  return (
    <div>
      <HeroSection
        title="TECNO SMART LEARNING"
        subtitle="Somos una empresa innovadora dedicada a desarrollar campañas multimedia educativas para la capacitación corporativa en seguridad informática y comunicación digital. Nuestra misión es proteger el activo más valioso de las organizaciones: su información."
        imageSrc="/images/onboarding/empresa.jpg"
        imageAlt="Equipo de TECNO SMART LEARNING trabajando en seguridad informática"
      />

      {/* Mission / Vision / Values */}
      <section className="py-12 md:py-20 border-t border-border">
        <h2 className="text-3xl font-bold text-primary mb-8">Nuestra Identidad</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-500/20 rounded-xl p-6 hover:shadow-lg hover:shadow-blue-500/10 transition-all opacity-0 animate-fade-in-up stagger-1">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="text-lg font-bold text-primary mb-3">Misión</h3>
            <p className="text-muted-foreground">
              Capacitar a nuevos colaboradores a través de materiales multimedia integrados en buenas prácticas de seguridad informática, creando una cultura de protección digital en cada organización.
            </p>
          </div>
          <div className="bg-gradient-to-br from-indigo-500/10 to-indigo-600/5 border border-indigo-500/20 rounded-xl p-6 hover:shadow-lg hover:shadow-indigo-500/10 transition-all opacity-0 animate-fade-in-up stagger-2">
            <div className="text-3xl mb-3">🔭</div>
            <h3 className="text-lg font-bold text-primary mb-3">Visión</h3>
            <p className="text-muted-foreground">
              Ser la plataforma líder en educación multimedia para seguridad corporativa, reconocidos por la efectividad e innovación de nuestros programas de capacitación digital.
            </p>
          </div>
          <div className="bg-gradient-to-br from-violet-500/10 to-violet-600/5 border border-violet-500/20 rounded-xl p-6 hover:shadow-lg hover:shadow-violet-500/10 transition-all opacity-0 animate-fade-in-up stagger-3">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="text-lg font-bold text-primary mb-3">Valores</h3>
            <p className="text-muted-foreground">
              Integridad digital, innovación educativa, protección proactiva y compromiso con la excelencia en cada contenido multimedia que desarrollamos.
            </p>
          </div>
        </div>
      </section>

      {/* Stats - Cyber threats */}
      <section className="py-12 md:py-20">
        <h2 className="text-3xl font-bold text-primary mb-3">¿Por qué es Importante?</h2>
        <p className="text-muted-foreground mb-8">Estadísticas globales de amenazas cibernéticas que resaltan la importancia de la capacitación.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { end: 94, suffix: '%', label: 'Del malware llega por email', icon: '📧' },
            { end: 43, suffix: '%', label: 'Ataques dirigidos a PyMES', icon: '🏢' },
            { end: 3, suffix: '.4M', label: 'Costo promedio de brecha (USD)', icon: '💰' },
            { end: 60, suffix: '%', label: 'Brechas por error humano', icon: '⚠️' },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-all opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-3xl mb-3">{stat.icon}</div>
              <p className="text-3xl font-bold text-primary mb-2">
                <AnimatedCounter end={stat.end} suffix={stat.suffix} />
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* History */}
      <TextImageCard
        title="Nuestro Compromiso"
        description="TECNO SMART LEARNING nace con el objetivo de cerrar la brecha entre la tecnología y la seguridad humana. Desarrollamos materiales multimedia integrados para plataforma web, redes sociales, capacitación corporativa y distribución digital que transforman la manera en que las empresas protegen su información."
        imageSrc="/images/onboarding/empresa.jpg"
        imageAlt="Compromiso con la seguridad digital"
      />

      {/* Areas of focus */}
      <section className="py-12 md:py-20 border-t border-border">
        <h2 className="text-3xl font-bold text-primary mb-8">Áreas de Enfoque</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              icon: '🌐',
              title: 'Plataforma Web',
              description: 'Desarrollo de sitios web interactivos con contenido multimedia educativo adaptado a las necesidades corporativas.',
            },
            {
              icon: '📱',
              title: 'Redes Sociales',
              description: 'Creación de contenido visual y multimedia optimizado para campañas de concientización en redes sociales corporativas.',
            },
            {
              icon: '🎓',
              title: 'Capacitación Corporativa',
              description: 'Programas de e-learning interactivos con evaluaciones, certificaciones y seguimiento del progreso del colaborador.',
            },
            {
              icon: '📦',
              title: 'Distribución Digital',
              description: 'Materiales descargables, infografías, videos y recursos multimedia listos para distribución en múltiples canales.',
            },
          ].map((area, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <div className="text-3xl mb-3">{area.icon}</div>
              <h3 className="text-lg font-bold text-primary mb-2">{area.title}</h3>
              <p className="text-muted-foreground">{area.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Resources */}
      <section className="py-12 md:py-20 border-t border-border">
        <LinkGroup
          title="Recursos Corporativos"
          items={[
            {
              label: 'INCIBE — Instituto de Ciberseguridad',
              href: 'https://www.incibe.es/',
              isExternal: true,
              description: 'Centro de recursos y alertas sobre ciberseguridad',
            },
            {
              label: 'OWASP — Seguridad en Aplicaciones',
              href: 'https://owasp.org/',
              isExternal: true,
              description: 'Fundación dedicada a mejorar la seguridad del software',
            },
            {
              label: 'NIST — Marco de Ciberseguridad',
              href: 'https://www.nist.gov/cyberframework',
              isExternal: true,
              description: 'Estándares y mejores prácticas de seguridad informática',
            },
            {
              label: 'CISA — Agencia de Ciberseguridad',
              href: 'https://www.cisa.gov/',
              isExternal: true,
              description: 'Recursos del gobierno de EE.UU. sobre ciber amenazas',
            },
          ]}
        />
      </section>

      <PageNavigation currentPath="/onboarding/empresa" />
    </div>
  )
}
