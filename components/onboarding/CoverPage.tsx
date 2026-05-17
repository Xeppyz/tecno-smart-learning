'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Shield, ArrowRight, BookOpen, Monitor, Share2, Download } from 'lucide-react'

export function CoverPage() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#0a1628] via-[#0f1f3d] to-[#162a54]">
      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="particle bg-blue-400/20"
            style={{
              width: `${6 + (i % 4) * 4}px`,
              height: `${6 + (i % 4) * 4}px`,
              left: `${(i * 8.3) % 100}%`,
              top: `${(i * 13.7) % 100}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${6 + (i % 3) * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* ── Hero Section ── */}
      <section className="relative z-10 flex items-center justify-center min-h-screen px-6">
        <div className="text-center max-w-3xl mx-auto">
          {/* UCEN Logo */}
          <div className="mb-8">
            <div className="inline-block bg-white rounded-2xl p-4 shadow-2xl shadow-blue-500/20">
              <Image
                src="/images/ucen-logo.svg"
                alt="Universidad Centroamericana de Ciencias Empresariales"
                width={320}
                height={80}
                className="h-16 w-auto"
                priority
              />
            </div>
          </div>

          {/* Badge */}
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-blue-200 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              Examen Parcial — Introduccion a la Multimedia
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            <span className="gradient-text">TECNO SMART</span>
            <br />
            <span className="text-white">LEARNING</span>
          </h1>

          {/* Shield */}
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-2xl glass animate-float">
              <Shield className="h-12 w-12 text-blue-300" />
            </div>
          </div>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-blue-200/90 mb-4 max-w-2xl mx-auto leading-relaxed">
            Buenas Practicas de Seguridad Informatica
            <br />
            y Comunicacion Digital
          </p>

          {/* CTA */}
          <div className="mb-12">
            <Link href="/onboarding">
              <Button
                size="lg"
                className="gap-3 text-lg px-8 py-6 bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white shadow-xl shadow-blue-500/30 animate-pulse-glow rounded-xl"
              >
                Iniciar Capacitacion
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>

          {/* Academic Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="glass rounded-xl px-4 py-3">
              <p className="text-[10px] text-blue-300/50 uppercase tracking-wider mb-1">Asignatura</p>
              <p className="text-blue-100 font-semibold text-sm">Introduccion a la Multimedia</p>
            </div>
            <div className="glass rounded-xl px-4 py-3">
              <p className="text-[10px] text-blue-300/50 uppercase tracking-wider mb-1">Docente</p>
              <p className="text-blue-100 font-semibold text-sm">ING. RICARDO ANTONIO LOPEZ OLIVAS</p>
            </div>
            <div className="glass rounded-xl px-4 py-3">
              <p className="text-[10px] text-blue-300/50 uppercase tracking-wider mb-1">Empresa</p>
              <p className="text-blue-100 font-semibold text-sm">TECNO SMART LEARNING</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── About the Project Section ── */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">Acerca del Proyecto</h2>
          <p className="text-blue-200/80 text-center max-w-3xl mx-auto mb-12 leading-relaxed">
            TECNO SMART LEARNING requiere desarrollar una campana multimedia educativa para capacitar a nuevos colaboradores sobre &quot;Buenas Practicas de Seguridad Informatica y Comunicacion Digital&quot;. La empresa necesita materiales multimedia integrados para: plataforma web, redes sociales, capacitacion corporativa y distribucion digital.
          </p>

          {/* Pillar Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass rounded-xl p-5 text-center hover:bg-white/10 transition-all">
              <div className="flex justify-center mb-3">
                <Monitor className="h-8 w-8 text-blue-300" />
              </div>
              <h3 className="text-white font-semibold text-sm mb-2">Plataforma Web</h3>
              <p className="text-blue-300/60 text-xs">Sitio interactivo con contenido multimedia educativo</p>
            </div>
            <div className="glass rounded-xl p-5 text-center hover:bg-white/10 transition-all">
              <div className="flex justify-center mb-3">
                <Share2 className="h-8 w-8 text-blue-300" />
              </div>
              <h3 className="text-white font-semibold text-sm mb-2">Redes Sociales</h3>
              <p className="text-blue-300/60 text-xs">Contenido visual para campanas de concientizacion</p>
            </div>
            <div className="glass rounded-xl p-5 text-center hover:bg-white/10 transition-all">
              <div className="flex justify-center mb-3">
                <BookOpen className="h-8 w-8 text-blue-300" />
              </div>
              <h3 className="text-white font-semibold text-sm mb-2">Capacitacion Corporativa</h3>
              <p className="text-blue-300/60 text-xs">Programas de e-learning con evaluaciones interactivas</p>
            </div>
            <div className="glass rounded-xl p-5 text-center hover:bg-white/10 transition-all">
              <div className="flex justify-center mb-3">
                <Download className="h-8 w-8 text-blue-300" />
              </div>
              <h3 className="text-white font-semibold text-sm mb-2">Distribucion Digital</h3>
              <p className="text-blue-300/60 text-xs">Materiales descargables para multiples canales</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Content of the Web Section ── */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">Contenido de la Web</h2>
          <p className="text-blue-200/60 text-center mb-10">Estructura del recorrido de capacitacion interactiva</p>
          <div className="space-y-4">
            {[
              { num: '01', title: 'La Empresa', desc: 'Mision, vision, valores y estadisticas de amenazas ciberneticas que resaltan la importancia de la seguridad.' },
              { num: '02', title: 'Equipo de Seguridad', desc: 'Departamentos clave (SOC, Auditoria, IAM, Red) y roles de ciberseguridad con tarjetas interactivas.' },
              { num: '03', title: 'Politicas y Protocolos', desc: 'Buenas practicas de seguridad informatica y comunicacion digital con checklist interactivo.' },
              { num: '04', title: 'Recursos y Herramientas', desc: 'Herramientas de seguridad, videos de capacitacion y material multimedia de la campana.' },
              { num: '05', title: 'Evaluacion Final', desc: 'Quiz interactivo de 10 preguntas sobre seguridad informatica con certificado al aprobar.' },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-5 glass rounded-xl p-5 hover:bg-white/10 transition-all"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-blue-500/30">
                  {item.num}
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1">{item.title}</h3>
                  <p className="text-blue-300/60 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer CTA ── */}
      <section className="relative z-10 py-16 px-6 text-center">
        <div className="max-w-2xl mx-auto glass rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-4">Comienza tu capacitacion</h2>
          <p className="text-blue-200/70 mb-6 text-sm">
            Navega por cada modulo de forma interactiva, completa los checklists y aprueba la evaluacion final para obtener tu certificado.
          </p>
          <Link href="/onboarding">
            <Button
              size="lg"
              className="gap-2 bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white shadow-lg shadow-blue-500/30"
            >
              Iniciar Recorrido
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>

        <p className="text-blue-300/30 text-xs mt-8">
          &copy; 2025 TECNO SMART LEARNING — Universidad Centroamericana de Ciencias Empresariales (UCEN)
        </p>
      </section>
    </div>
  )
}
