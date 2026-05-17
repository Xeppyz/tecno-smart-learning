'use client'

import { HeroSection } from '@/components/onboarding/HeroSection'
import { AccordionSection } from '@/components/onboarding/AccordionSection'
import { InteractiveChecklist } from '@/components/onboarding/InteractiveChecklist'
import { useTrackVisit } from '@/components/onboarding/ProgressTracker'
import { PageNavigation } from '@/components/onboarding/PageNavigation'

export default function ProcesosPage() {
  useTrackVisit('procesos')

  return (
    <div>
      <HeroSection
        title="Políticas y Protocolos"
        subtitle="Conoce las buenas prácticas de seguridad informática y comunicación digital que todo colaborador debe seguir. Estas políticas protegen tanto a la empresa como a ti."
        imageSrc="/images/onboarding/procesos.jpg"
        imageAlt="Políticas de seguridad informática"
      />

      {/* Security Best Practices - Accordion */}
      <section className="py-12 md:py-20 border-t border-border">
        <AccordionSection
          title="🔐 Buenas Prácticas de Seguridad Informática"
          items={[
            {
              icon: '🔑',
              title: 'Gestión Segura de Contraseñas',
              content: 'Usa contraseñas únicas de al menos 12 caracteres con mayúsculas, minúsculas, números y símbolos. Nunca compartas contraseñas. Utiliza un gestor de contraseñas corporativo como 1Password o LastPass. Cambia tus contraseñas cada 90 días y activa la autenticación de dos factores (2FA) en todas tus cuentas.',
            },
            {
              icon: '🎣',
              title: 'Prevención de Phishing',
              content: 'Verifica siempre el remitente de los correos electrónicos. No hagas clic en enlaces sospechosos ni descargues archivos de fuentes desconocidas. Los ataques de phishing son la causa del 94% de las infecciones de malware. Reporta cualquier correo sospechoso al equipo SOC inmediatamente.',
            },
            {
              icon: '📱',
              title: 'Seguridad en Dispositivos Móviles',
              content: 'Mantén tu dispositivo bloqueado con contraseña o biometría. Instala solo apps del store oficial. Mantén actualizado el sistema operativo. No conectes a redes WiFi públicas sin VPN. Activa el cifrado del dispositivo y la función de borrado remoto.',
            },
            {
              icon: '🌐',
              title: 'Navegación Segura',
              content: 'Usa solo el navegador aprobado por la empresa. Verifica que los sitios tengan HTTPS antes de ingresar información sensible. No descargues software de sitios no autorizados. Utiliza el bloqueador de publicidad corporativo para evitar malvertising.',
            },
            {
              icon: '💾',
              title: 'Respaldo y Protección de Datos',
              content: 'Guarda archivos de trabajo solo en plataformas autorizadas (SharePoint, Google Drive corporativo). Realiza respaldos periódicos de información crítica. No uses USB personales en equipos corporativos. Clasifica la información según su nivel de confidencialidad.',
            },
            {
              icon: '🔒',
              title: 'Uso de VPN Corporativo',
              content: 'Conéctate siempre a la VPN cuando trabajes fuera de la oficina o uses redes públicas. La VPN cifra tu tráfico y protege tus comunicaciones. Asegúrate de que la VPN esté activa antes de acceder a recursos corporativos.',
            },
          ]}
        />
      </section>

      {/* Digital Communication - Accordion */}
      <section className="py-12 md:py-20 border-t border-border">
        <AccordionSection
          title="📧 Comunicación Digital Segura"
          items={[
            {
              icon: '✉️',
              title: 'Email Corporativo',
              content: 'Usa exclusivamente el email corporativo para comunicaciones laborales. No reenvíes correos internos a cuentas personales. Verifica los destinatarios antes de enviar información confidencial. Usa la firma digital corporativa en todos tus correos.',
            },
            {
              icon: '💬',
              title: 'Mensajería Instantánea',
              content: 'Utiliza solo las plataformas de mensajería aprobadas (Microsoft Teams, Slack corporativo). No compartas información confidencial por WhatsApp personal. Configura la verificación en dos pasos. No aceptes solicitudes de contacto de desconocidos.',
            },
            {
              icon: '📹',
              title: 'Videoconferencias',
              content: 'Usa contraseñas en reuniones virtuales. Verifica los asistentes antes de compartir pantalla con información sensible. No grabes reuniones sin consentimiento. Cierra sesión al terminar. Usa fondos virtuales si estás en un lugar público.',
            },
            {
              icon: '📲',
              title: 'Redes Sociales Corporativas',
              content: 'Sigue las guías de marca al publicar en nombre de la empresa. No compartas información interna o confidencial. Reporta cuentas que se hagan pasar por la empresa. Separa tu presencia personal de la corporativa.',
            },
            {
              icon: '📎',
              title: 'Compartir Archivos',
              content: 'Usa únicamente las plataformas autorizadas para compartir archivos (OneDrive, Google Drive). Configura permisos adecuados (solo lectura vs. edición). No compartas archivos confidenciales por canales no seguros. Verifica los permisos de acceso periódicamente.',
            },
          ]}
        />
      </section>

      {/* Interactive Checklist */}
      <section className="py-12 md:py-20 border-t border-border">
        <h2 className="text-3xl font-bold text-primary mb-6">✅ Checklist de Seguridad del Colaborador</h2>
        <p className="text-muted-foreground mb-8">Marca cada ítem conforme vayas cumpliendo con las buenas prácticas. Tu progreso se guarda automáticamente.</p>
        <InteractiveChecklist
          storageKey="tsl-security-checklist"
          items={[
            { id: 'password', label: 'Configuré contraseñas seguras en todas mis cuentas', description: 'Mínimo 12 caracteres con combinación de tipos' },
            { id: '2fa', label: 'Activé la autenticación de dos factores (2FA)', description: 'En email, VPN y sistemas críticos' },
            { id: 'vpn', label: 'Instalé y probé la VPN corporativa', description: 'Verificar conexión desde fuera de la oficina' },
            { id: 'antivirus', label: 'Verifiqué que el antivirus está actualizado', description: 'Debe estar activo y con base de datos al día' },
            { id: 'backup', label: 'Configuré el respaldo automático de archivos', description: 'En la plataforma de almacenamiento autorizada' },
            { id: 'phishing', label: 'Completé el entrenamiento de phishing', description: 'Identifiqué correctamente los correos de prueba' },
            { id: 'policy', label: 'Leí la política de seguridad de la empresa', description: 'Documento completo disponible en el portal interno' },
            { id: 'report', label: 'Sé cómo reportar un incidente de seguridad', description: 'Conozco los canales de reporte y escalamiento' },
          ]}
        />
      </section>

      {/* First Day Protocol */}
      <section className="py-12 md:py-20 border-t border-border">
        <h2 className="text-3xl font-bold text-primary mb-8">Protocolo del Primer Día</h2>
        <div className="space-y-4">
          {[
            { step: '1', title: 'Recepción de Credenciales', desc: 'Recibirás tu usuario y contraseña temporal del equipo IT. Cambia la contraseña inmediatamente.' },
            { step: '2', title: 'Configuración de Seguridad', desc: 'Instala el antivirus corporativo, configura 2FA y la VPN en todos tus dispositivos de trabajo.' },
            { step: '3', title: 'Capacitación Inicial', desc: 'Completa este módulo de onboarding y la evaluación de seguridad informática.' },
            { step: '4', title: 'Firma de Políticas', desc: 'Lee y firma digitalmente las políticas de seguridad, privacidad y uso aceptable.' },
            { step: '5', title: 'Simulacro de Phishing', desc: 'Participa en tu primer simulacro de phishing para practicar la detección de amenazas.' },
            { step: '6', title: 'Reunión con el CISO', desc: 'Sesión grupal donde se presentan las principales amenazas y canales de reporte.' },
          ].map((item, index) => (
            <div
              key={index}
              className="flex gap-6 items-start bg-card border border-border rounded-lg p-6 hover:shadow-md transition-all hover:border-primary/30"
            >
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-br from-primary to-blue-700 text-white font-bold text-lg shadow-lg shadow-primary/20">
                  {item.step}
                </div>
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-bold text-primary mb-2">{item.title}</h4>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PageNavigation currentPath="/onboarding/procesos" />
    </div>
  )
}
