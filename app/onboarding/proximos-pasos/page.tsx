'use client'

import { HeroSection } from '@/components/onboarding/HeroSection'
import { InteractiveQuiz } from '@/components/onboarding/InteractiveQuiz'
import { useTrackVisit } from '@/components/onboarding/ProgressTracker'
import { PageNavigation } from '@/components/onboarding/PageNavigation'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const securityQuestions = [
  {
    question: '¿Cuál es la longitud mínima recomendada para una contraseña segura?',
    options: ['6 caracteres', '8 caracteres', '12 caracteres', '4 caracteres'],
    correctIndex: 2,
    explanation: 'Una contraseña segura debe tener al menos 12 caracteres combinando mayúsculas, minúsculas, números y símbolos. Las contraseñas cortas son vulnerables a ataques de fuerza bruta.',
  },
  {
    question: '¿Qué porcentaje del malware se distribuye a través del correo electrónico?',
    options: ['50%', '75%', '94%', '30%'],
    correctIndex: 2,
    explanation: 'El 94% del malware se distribuye por email, lo que hace que la prevención de phishing sea una de las habilidades más importantes en seguridad informática.',
  },
  {
    question: '¿Qué debes hacer si recibes un correo sospechoso con un enlace?',
    options: [
      'Hacer clic para verificar si es real',
      'Reportarlo al equipo SOC y eliminarlo',
      'Reenviarlo a compañeros para que opinen',
      'Ignorarlo y dejarlo en la bandeja de entrada',
    ],
    correctIndex: 1,
    explanation: 'Nunca hagas clic en enlaces sospechosos. Reporta inmediatamente al equipo SOC (Security Operations Center) para que investiguen el incidente.',
  },
  {
    question: '¿Cuándo debes usar la VPN corporativa?',
    options: [
      'Solo cuando trabajo desde casa',
      'Nunca, no es necesaria',
      'Solo en redes WiFi públicas',
      'Siempre que estés fuera de la red corporativa',
    ],
    correctIndex: 3,
    explanation: 'La VPN debe usarse siempre que estés fuera de la red corporativa — ya sea en casa, un café, un hotel o cualquier otra red. Cifra todo tu tráfico y protege tus comunicaciones.',
  },
  {
    question: '¿Qué es la autenticación de dos factores (2FA)?',
    options: [
      'Usar dos contraseñas diferentes',
      'Un método que requiere dos formas de verificación de identidad',
      'Iniciar sesión desde dos dispositivos',
      'Compartir tu contraseña con un compañero',
    ],
    correctIndex: 1,
    explanation: '2FA requiere dos formas de verificación: algo que sabes (contraseña) + algo que tienes (código en tu teléfono) o algo que eres (huella digital). Esto hace mucho más difícil que un atacante acceda a tu cuenta.',
  },
  {
    question: '¿Dónde debes almacenar archivos de trabajo confidenciales?',
    options: [
      'En un USB personal',
      'En tu email personal',
      'En la plataforma de almacenamiento autorizada (SharePoint/OneDrive)',
      'En el escritorio de tu computadora',
    ],
    correctIndex: 2,
    explanation: 'Los archivos confidenciales deben almacenarse únicamente en las plataformas autorizadas por la empresa (SharePoint, OneDrive corporativo) que tienen cifrado, control de acceso y respaldo automático.',
  },
  {
    question: '¿Cuál es la principal causa de brechas de seguridad en las empresas?',
    options: [
      'Hackers sofisticados',
      'Fallos en el hardware',
      'Error humano',
      'Virus informáticos',
    ],
    correctIndex: 2,
    explanation: 'El 60% de las brechas de seguridad son causadas por error humano — clic en phishing, contraseñas débiles, compartir información sin verificar. Por eso la capacitación es fundamental.',
  },
  {
    question: '¿Qué debes hacer antes de compartir pantalla en una videoconferencia?',
    options: [
      'Nada, simplemente compartir',
      'Verificar los asistentes y cerrar documentos confidenciales',
      'Grabar la reunión primero',
      'Pedir permiso al jefe',
    ],
    correctIndex: 1,
    explanation: 'Antes de compartir pantalla, verifica quiénes están en la reunión y cierra cualquier documento, email o ventana con información confidencial que no sea relevante para la presentación.',
  },
  {
    question: '¿Qué significa el ícono de candado verde (🔒) en la barra de direcciones del navegador?',
    options: [
      'El sitio es 100% seguro',
      'La conexión usa cifrado HTTPS',
      'El sitio no tiene virus',
      'El sitio es del gobierno',
    ],
    correctIndex: 1,
    explanation: 'El candado indica que la conexión usa HTTPS (cifrado). Sin embargo, no garantiza que el sitio sea legítimo — un sitio de phishing también puede tener HTTPS. Siempre verifica el dominio completo.',
  },
  {
    question: '¿Cada cuánto tiempo se recomienda cambiar las contraseñas corporativas?',
    options: [
      'Nunca, si es segura no hay necesidad',
      'Cada semana',
      'Cada 90 días',
      'Solo cuando hay un incidente',
    ],
    correctIndex: 2,
    explanation: 'La política corporativa recomienda cambiar contraseñas cada 90 días. Sin embargo, si sospechas que tu contraseña ha sido comprometida, cámbiala inmediatamente y reporta al equipo de seguridad.',
  },
]

export default function ProximosPasosPage() {
  useTrackVisit('evaluacion')

  return (
    <div>
      <HeroSection
        title="Evaluación Final"
        subtitle="Es hora de poner a prueba tus conocimientos sobre seguridad informática y comunicación digital. Completa el quiz para obtener tu certificado de capacitación."
        imageSrc="/images/onboarding/conclusion.jpg"
        imageAlt="Evaluación de seguridad informática"
      />

      {/* Quiz */}
      <section className="py-12 md:py-20 border-t border-border">
        <h2 className="text-3xl font-bold text-primary mb-3">🎯 Quiz de Seguridad Informática</h2>
        <p className="text-muted-foreground mb-8">
          Responde las siguientes preguntas sobre buenas prácticas de seguridad informática y comunicación digital. Necesitas un 70% para aprobar.
        </p>
        <InteractiveQuiz
          questions={securityQuestions}
          title="Evaluación de Seguridad Informática"
          passingScore={70}
        />
      </section>

      {/* Contacts */}
      <section className="py-12 md:py-20 border-t border-border">
        <h2 className="text-3xl font-bold text-primary mb-8">Contactos del Equipo de Seguridad</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              icon: '🛡️',
              role: 'CISO',
              name: 'Ana Martínez',
              email: 'ciso@tecnosmartlearning.com',
              channel: '#seguridad-info',
              desc: 'Responsable de la estrategia de seguridad de la información',
            },
            {
              icon: '🔍',
              role: 'Equipo SOC',
              name: 'Centro de Operaciones de Seguridad',
              email: 'soc@tecnosmartlearning.com',
              channel: '#soc-alerts',
              desc: 'Monitoreo 24/7 y respuesta a incidentes',
            },
            {
              icon: '🎓',
              role: 'Capacitación',
              name: 'María López',
              email: 'capacitacion@tecnosmartlearning.com',
              channel: '#training',
              desc: 'Programas de formación y concientización',
            },
            {
              icon: '⚙️',
              role: 'IT Support',
              name: 'Equipo de Soporte',
              email: 'itsupport@tecnosmartlearning.com',
              channel: '#it-help',
              desc: 'Problemas técnicos, accesos y configuración',
            },
          ].map((contact, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-primary/5 to-transparent border border-primary/20 rounded-xl p-6 hover:shadow-lg transition-all"
            >
              <div className="flex items-start gap-3 mb-4">
                <span className="text-3xl">{contact.icon}</span>
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                    {contact.role}
                  </p>
                  <p className="font-bold text-foreground">{contact.name}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{contact.desc}</p>
              <div className="space-y-1 text-xs">
                <p>
                  <span className="font-medium text-foreground">Email:</span>{' '}
                  <a href={`mailto:${contact.email}`} className="text-primary hover:underline">
                    {contact.email}
                  </a>
                </p>
                <p>
                  <span className="font-medium text-foreground">Canal:</span>{' '}
                  <span className="text-primary">{contact.channel}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 md:py-20 bg-gradient-to-r from-primary/10 to-blue-600/5 rounded-xl p-8 border border-primary/20">
        <h2 className="text-3xl font-bold text-primary mb-4 text-center">
          ¡Gracias por completar la capacitación!
        </h2>
        <p className="text-lg text-muted-foreground mb-6 text-center max-w-2xl mx-auto">
          Recuerda: la seguridad informática es responsabilidad de todos. Aplica lo aprendido cada día y no dudes en reportar cualquier amenaza o comportamiento sospechoso.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/onboarding">
            <Button variant="outline" size="lg">
              Volver al Inicio
            </Button>
          </Link>
          <a href="mailto:soc@tecnosmartlearning.com">
            <Button size="lg" className="gap-2">
              🛡️ Contactar al SOC
            </Button>
          </a>
        </div>
      </section>

      {/* Academic info */}
      <section className="py-8 text-center">
        <div className="bg-muted rounded-xl p-6 max-w-md mx-auto">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Proyecto Académico</p>
          <p className="text-sm font-semibold text-foreground mb-1">Examen Parcial — Introducción a la Multimedia</p>
          <p className="text-sm text-muted-foreground">ING. RICARDO ANTONIO LOPEZ OLIVAS</p>
          <p className="text-xs text-muted-foreground mt-2">Universidad Centroamericana de Ciencias Empresariales (UCEN)</p>
        </div>
      </section>

      <PageNavigation currentPath="/onboarding/proximos-pasos" />
    </div>
  )
}
