import type { Metadata } from 'next'
import { ReactNode } from 'react'
import { MainLayout } from '@/components/onboarding/MainLayout'

export const metadata: Metadata = {
  title: 'TECNO SMART LEARNING — Capacitación en Seguridad Informática',
  description: 'Plataforma interactiva de capacitación en Buenas Prácticas de Seguridad Informática y Comunicación Digital',
}

export default function OnboardingLayout({
  children,
}: {
  children: ReactNode
}) {
  return <MainLayout>{children}</MainLayout>
}
