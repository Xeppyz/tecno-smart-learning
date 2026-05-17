'use client'

import { HeroSection } from '@/components/onboarding/HeroSection'
import { VideoEmbed } from '@/components/onboarding/VideoEmbed'
import { LinkGroup } from '@/components/onboarding/LinkGroup'
import { useTrackVisit } from '@/components/onboarding/ProgressTracker'
import { PageNavigation } from '@/components/onboarding/PageNavigation'

export default function RecursosPage() {
  useTrackVisit('recursos')

  return (
    <div>
      <HeroSection
        title="Recursos y Herramientas"
        subtitle="Accede a las herramientas de seguridad, videos de capacitación y material multimedia que necesitas para proteger la información corporativa."
        imageSrc="/images/onboarding/recursos.jpg"
        imageAlt="Herramientas de seguridad informática"
      />

      {/* Security Tools */}
      <section className="py-12 md:py-20 border-t border-border">
        <h2 className="text-3xl font-bold text-primary mb-3">Herramientas de Seguridad</h2>
        <p className="text-muted-foreground mb-8">Software y servicios que debes usar para mantener tu entorno seguro.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: '🔐', name: '1Password', category: 'Gestor de Contraseñas' },
            { icon: '🛡️', name: 'CrowdStrike', category: 'Antivirus / EDR' },
            { icon: '🌐', name: 'Cisco AnyConnect', category: 'VPN Corporativo' },
            { icon: '📧', name: 'Proofpoint', category: 'Filtro de Email' },
            { icon: '🔒', name: 'Okta', category: 'SSO / Identidad' },
            { icon: '☁️', name: 'Microsoft 365', category: 'Productividad' },
            { icon: '💬', name: 'Microsoft Teams', category: 'Comunicación' },
            { icon: '📊', name: 'Splunk', category: 'Monitoreo SIEM' },
          ].map((tech, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-4 text-center hover:shadow-lg hover:-translate-y-1 transition-all opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="text-3xl mb-2">{tech.icon}</div>
              <p className="font-bold text-foreground text-sm">{tech.name}</p>
              <p className="text-xs text-muted-foreground">{tech.category}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Video Tutorial */}
      <section className="py-12 md:py-20 border-t border-border">
        <h2 className="text-3xl font-bold text-primary mb-3">Video de Capacitación</h2>
        <p className="text-lg text-muted-foreground mb-8 text-center max-w-2xl mx-auto">
          Mira este video sobre las buenas prácticas de seguridad informática para nuevos colaboradores.
        </p>
        <VideoEmbed
          videoId="inWWhr5tnEA"
          title="Buenas Prácticas de Seguridad Informática"
        />
      </section>

      {/* Communication Tools */}
      <section className="py-12 md:py-20 bg-gradient-to-br from-primary/5 to-blue-600/5 rounded-xl p-8">
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">
          Herramientas de Comunicación Digital
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: '✉️',
              name: 'Email Corporativo',
              desc: 'Outlook con cifrado y firma digital integrada',
              features: 'Cifrado TLS, DLP, filtro antispam',
            },
            {
              icon: '💬',
              name: 'Microsoft Teams',
              desc: 'Chat, videollamadas y colaboración en equipo',
              features: 'Cifrado E2E, cumplimiento, archivado',
            },
            {
              icon: '📁',
              name: 'SharePoint / OneDrive',
              desc: 'Almacenamiento seguro en la nube con control de acceso',
              features: 'Versionado, permisos granulares, DLP',
            },
            {
              icon: '📋',
              name: 'Jira / Confluence',
              desc: 'Gestión de proyectos y documentación interna',
              features: 'Auditoría, SSO, control de acceso',
            },
            {
              icon: '🔄',
              name: 'GitHub Enterprise',
              desc: 'Repositorios de código con seguridad avanzada',
              features: 'Escaneo de secretos, code review, 2FA',
            },
            {
              icon: '📹',
              name: 'Zoom Business',
              desc: 'Videoconferencias con cifrado de extremo a extremo',
              features: 'Salas de espera, contraseñas, grabación segura',
            },
          ].map((tool, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-all opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl mb-3">{tool.icon}</div>
              <h4 className="text-lg font-bold text-primary mb-2">{tool.name}</h4>
              <p className="text-sm text-muted-foreground mb-3">{tool.desc}</p>
              <p className="text-xs text-primary/70 font-medium bg-primary/5 rounded-full px-3 py-1 inline-block">{tool.features}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Material types for campaign */}
      <section className="py-12 md:py-20 border-t border-border">
        <h2 className="text-3xl font-bold text-primary mb-8">Material Multimedia de la Campaña</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              icon: '🎬',
              title: 'Videos Educativos',
              description: 'Contenido audiovisual de capacitación con animaciones y narraciones sobre seguridad informática.',
              format: 'MP4 / YouTube / Intranet',
            },
            {
              icon: '📊',
              title: 'Infografías',
              description: 'Gráficos visuales con datos clave sobre amenazas cibernéticas y mejores prácticas de seguridad.',
              format: 'PNG / PDF / Redes Sociales',
            },
            {
              icon: '🌐',
              title: 'Plataforma Web Interactiva',
              description: 'Este mismo sitio web — con quiz, checklists y seguimiento de progreso para los colaboradores.',
              format: 'Web Responsive / PWA',
            },
            {
              icon: '📱',
              title: 'Posts para Redes Sociales',
              description: 'Contenido visual optimizado para campañas de concientización en redes sociales corporativas.',
              format: 'Instagram / LinkedIn / Facebook',
            },
          ].map((material, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl flex-shrink-0">{material.icon}</div>
                <div>
                  <h3 className="text-lg font-bold text-primary mb-2">{material.title}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{material.description}</p>
                  <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
                    {material.format}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Access Links */}
      <section className="py-12 md:py-20 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <LinkGroup
            title="Recursos de Seguridad"
            items={[
              {
                label: 'SANS Institute — Recursos de Seguridad',
                href: 'https://www.sans.org/security-resources/',
                isExternal: true,
                description: 'Guías, whitepapers y políticas de seguridad informática',
              },
              {
                label: 'Cybrary — Capacitación Gratuita',
                href: 'https://www.cybrary.it/',
                isExternal: true,
                description: 'Cursos y certificaciones en ciberseguridad',
              },
              {
                label: 'Have I Been Pwned?',
                href: 'https://haveibeenpwned.com/',
                isExternal: true,
                description: 'Verifica si tu email ha sido comprometido en una brecha',
              },
              {
                label: 'VirusTotal — Análisis de Archivos',
                href: 'https://www.virustotal.com/',
                isExternal: true,
                description: 'Analiza archivos y URLs sospechosas en busca de malware',
              },
            ]}
          />
          <LinkGroup
            title="Material Educativo"
            items={[
              {
                label: 'Google — Contraseñas Seguras',
                href: 'https://safety.google/authentication/',
                isExternal: true,
                description: 'Guía de Google sobre autenticación y contraseñas seguras',
              },
              {
                label: 'Microsoft — Security Checklist',
                href: 'https://www.microsoft.com/en-us/security/business/security-101',
                isExternal: true,
                description: 'Lista de verificación de seguridad de Microsoft',
              },
              {
                label: 'GDPR — Reglamento de Protección de Datos',
                href: 'https://gdpr.eu/',
                isExternal: true,
                description: 'Todo sobre el Reglamento General de Protección de Datos',
              },
              {
                label: 'PhishTank — Base de Datos Anti-Phishing',
                href: 'https://phishtank.org/',
                isExternal: true,
                description: 'Comunidad colaborativa para identificar sitios de phishing',
              },
            ]}
          />
        </div>
      </section>

      <PageNavigation currentPath="/onboarding/recursos" />
    </div>
  )
}
