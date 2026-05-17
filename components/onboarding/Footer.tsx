import Link from 'next/link'
import { Shield } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-[#0a1628] border-t border-white/10 mt-20 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="h-5 w-5 text-blue-400" />
              <h3 className="font-bold text-lg text-white">TECNO SMART LEARNING</h3>
            </div>
            <p className="text-sm text-blue-200/50">
              Campaña multimedia educativa para capacitar nuevos colaboradores en buenas prácticas de seguridad informática.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-blue-100 mb-4">Módulos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/onboarding/empresa" className="text-blue-300/70 hover:text-blue-300 transition-colors">
                  La Empresa
                </Link>
              </li>
              <li>
                <Link href="/onboarding/equipo" className="text-blue-300/70 hover:text-blue-300 transition-colors">
                  Equipo de Seguridad
                </Link>
              </li>
              <li>
                <Link href="/onboarding/procesos" className="text-blue-300/70 hover:text-blue-300 transition-colors">
                  Políticas y Protocolos
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-blue-100 mb-4">Recursos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/onboarding/recursos" className="text-blue-300/70 hover:text-blue-300 transition-colors">
                  Herramientas de Seguridad
                </Link>
              </li>
              <li>
                <Link href="/onboarding/recursos" className="text-blue-300/70 hover:text-blue-300 transition-colors">
                  Videos de Capacitación
                </Link>
              </li>
              <li>
                <Link href="/onboarding/proximos-pasos" className="text-blue-300/70 hover:text-blue-300 transition-colors">
                  Evaluación Final
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-blue-100 mb-4">Información Académica</h4>
            <ul className="space-y-2 text-sm text-blue-300/70">
              <li>Asignatura: Introducción a la Multimedia</li>
              <li>Docente: ING. RICARDO ANTONIO LOPEZ OLIVAS</li>
              <li>Universidad: UCEN</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <p className="text-center text-sm text-blue-300/40">
            © 2025 TECNO SMART LEARNING — Universidad Centroamericana de Ciencias Empresariales
          </p>
          <p className="text-center text-xs text-blue-300/25 mt-3">
            Responsive Design | Multimedia Educativa | Seguridad Informática
          </p>
        </div>
      </div>
    </footer>
  )
}
