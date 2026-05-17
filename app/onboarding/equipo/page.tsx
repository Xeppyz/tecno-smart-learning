'use client'

import { HeroSection } from '@/components/onboarding/HeroSection'
import { FlipCard } from '@/components/onboarding/FlipCard'
import { useTrackVisit } from '@/components/onboarding/ProgressTracker'
import { PageNavigation } from '@/components/onboarding/PageNavigation'

export default function EquipoPage() {
  useTrackVisit('equipo')

  return (
    <div>
      <HeroSection
        title="Equipo de Seguridad"
        subtitle="Conoce los departamentos y roles clave que trabajan diariamente para proteger la información y los sistemas de TECNO SMART LEARNING. Cada miembro del equipo juega un papel crucial."
        imageSrc="/images/onboarding/equipo.jpg"
        imageAlt="Equipo de seguridad informática de TECNO SMART LEARNING"
      />

      {/* Departments - Flip Cards */}
      <section className="py-12 md:py-20 border-t border-border">
        <h2 className="text-3xl font-bold text-primary mb-3">Departamentos Clave</h2>
        <p className="text-muted-foreground mb-8">Haz clic en cada tarjeta para descubrir los detalles del departamento.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FlipCard
            frontIcon="🛡️"
            frontTitle="SOC — Centro de Operaciones"
            frontDescription="Monitoreo 24/7 de amenazas y respuesta a incidentes"
            backTitle="SOC — Detalles"
            backContent="El Security Operations Center monitorea amenazas en tiempo real."
            backItems={[
              'Monitoreo continuo de red',
              'Respuesta rápida a incidentes',
              'Análisis de logs y eventos',
              'Líder: Ana Martínez, CISO',
            ]}
          />
          <FlipCard
            frontIcon="🔍"
            frontTitle="Auditoría y Compliance"
            frontDescription="Cumplimiento normativo y auditorías de seguridad"
            backTitle="Auditoría — Detalles"
            backContent="Aseguran el cumplimiento de normativas y estándares de seguridad."
            backItems={[
              'Auditorías periódicas de sistemas',
              'Cumplimiento GDPR / ISO 27001',
              'Evaluación de riesgos',
              'Líder: Carlos Rodríguez',
            ]}
          />
          <FlipCard
            frontIcon="🎓"
            frontTitle="Capacitación y Concientización"
            frontDescription="Programas de formación en seguridad para colaboradores"
            backTitle="Capacitación — Detalles"
            backContent="Desarrollan programas de e-learning multimedia interactivos."
            backItems={[
              'Talleres de phishing simulado',
              'Videos de capacitación',
              'Evaluaciones periódicas',
              'Líder: María López',
            ]}
          />
          <FlipCard
            frontIcon="🔐"
            frontTitle="Gestión de Identidades"
            frontDescription="Control de accesos, autenticación y autorización"
            backTitle="IAM — Detalles"
            backContent="Gestionan quién tiene acceso a qué recursos y cuándo."
            backItems={[
              'Single Sign-On (SSO)',
              'Autenticación multifactor',
              'Gestión de privilegios',
              'Líder: Fernando García',
            ]}
          />
          <FlipCard
            frontIcon="🌐"
            frontTitle="Seguridad de Red"
            frontDescription="Protección de infraestructura y comunicaciones"
            backTitle="Network Security — Detalles"
            backContent="Protegen la infraestructura de comunicaciones y red corporativa."
            backItems={[
              'Firewalls y segmentación',
              'VPN corporativo',
              'Detección de intrusiones',
              'Líder: Roberto Silva',
            ]}
          />
          <FlipCard
            frontIcon="📱"
            frontTitle="Comunicación Digital"
            frontDescription="Seguridad en canales de comunicación y redes sociales"
            backTitle="Comunicación — Detalles"
            backContent="Aseguran las comunicaciones digitales de la empresa."
            backItems={[
              'Email seguro con cifrado',
              'Mensajería corporativa',
              'Políticas de redes sociales',
              'Líder: Laura Pérez',
            ]}
          />
        </div>
      </section>

      {/* Culture */}
      <section className="py-12 md:py-20 bg-gradient-to-br from-primary/5 to-blue-600/5 rounded-xl p-8">
        <h2 className="text-3xl font-bold text-primary mb-6 text-center">
          Cultura de Seguridad
        </h2>
        <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
          En TECNO SMART LEARNING, la seguridad no es solo un departamento — es una responsabilidad compartida por todos.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { icon: '🤝', title: 'Responsabilidad Compartida', description: 'Cada colaborador es la primera línea de defensa' },
            { icon: '📚', title: 'Aprendizaje Continuo', description: 'Capacitación constante en nuevas amenazas' },
            { icon: '🚨', title: 'Reportar sin Miedo', description: 'Cultura abierta para reportar incidentes' },
            { icon: '🔄', title: 'Mejora Continua', description: 'Actualizamos protocolos constantemente' },
          ].map((value, index) => (
            <div
              key={index}
              className="text-center bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="text-3xl mb-3">{value.icon}</div>
              <h4 className="font-bold text-primary mb-2">{value.title}</h4>
              <p className="text-sm text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Roles overview */}
      <section className="py-12 md:py-20 border-t border-border">
        <h2 className="text-3xl font-bold text-primary mb-8">Roles en Seguridad Informática</h2>
        <div className="space-y-4">
          {[
            {
              role: 'CISO',
              fullName: 'Chief Information Security Officer',
              description: 'Responsable de la estrategia general de seguridad de la información en la organización.',
            },
            {
              role: 'Analista SOC',
              fullName: 'Security Operations Center Analyst',
              description: 'Monitorea alertas de seguridad, investiga incidentes y coordina la respuesta ante amenazas.',
            },
            {
              role: 'Pentester',
              fullName: 'Penetration Tester',
              description: 'Realiza pruebas de penetración para identificar vulnerabilidades antes que los atacantes.',
            },
            {
              role: 'DPO',
              fullName: 'Data Protection Officer',
              description: 'Asegura el cumplimiento de las leyes de protección de datos y privacidad.',
            },
          ].map((item, index) => (
            <div
              key={index}
              className="flex gap-4 items-start bg-card border border-border rounded-lg p-5 hover:shadow-md transition-all hover:border-primary/30"
            >
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary font-bold text-sm">
                  {item.role.slice(0, 2)}
                </div>
              </div>
              <div>
                <h4 className="text-lg font-bold text-primary">{item.role}</h4>
                <p className="text-xs text-muted-foreground/60 mb-1">{item.fullName}</p>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PageNavigation currentPath="/onboarding/equipo" />
    </div>
  )
}
