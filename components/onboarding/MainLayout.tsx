import { ReactNode } from 'react'
import { Navigation } from './Navigation'
import { Breadcrumb } from './Breadcrumb'
import { Footer } from './Footer'

interface MainLayoutProps {
  children: ReactNode
  showBreadcrumb?: boolean
}

export function MainLayout({
  children,
  showBreadcrumb = true,
}: MainLayoutProps) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Navigation Sidebar - hidden on mobile, visible on desktop */}
      <Navigation />

      {/* Main Content */}
      <main className="flex-1 md:ml-64">
        {/* Mobile Top Spacing */}
        <div className="h-16 md:h-0" />

        {/* Content Container */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          {showBreadcrumb && <Breadcrumb />}
          {children}
        </div>

        {/* Footer */}
        <Footer />
      </main>
    </div>
  )
}
