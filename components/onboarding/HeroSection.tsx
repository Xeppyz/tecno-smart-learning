import Image from 'next/image'
import { ReactNode } from 'react'

interface HeroSectionProps {
  title: string
  subtitle?: string
  imageSrc: string
  imageAlt: string
  children?: ReactNode
  reversed?: boolean
}

export function HeroSection({
  title,
  subtitle,
  imageSrc,
  imageAlt,
  children,
  reversed = false,
}: HeroSectionProps) {
  const imageElement = (
    <div className="relative h-64 sm:h-80 md:h-96 rounded-xl overflow-hidden shadow-lg">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        className="object-cover"
        priority
      />
    </div>
  )

  const contentElement = (
    <div>
      <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-4">
        {title}
      </h1>
      {subtitle && (
        <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
          {subtitle}
        </p>
      )}
      {children}
    </div>
  )

  return (
    <section className="py-12 md:py-20">
      <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${reversed ? 'md:grid-flow-dense' : ''}`}>
        {reversed ? (
          <>
            {imageElement}
            {contentElement}
          </>
        ) : (
          <>
            {contentElement}
            {imageElement}
          </>
        )}
      </div>
    </section>
  )
}
