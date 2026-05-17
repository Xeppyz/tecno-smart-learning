import Image from 'next/image'
import { ReactNode } from 'react'

interface TextImageCardProps {
  title: string
  description?: string
  imageSrc: string
  imageAlt: string
  children?: ReactNode
  reversed?: boolean
}

export function TextImageCard({
  title,
  description,
  imageSrc,
  imageAlt,
  children,
  reversed = false,
}: TextImageCardProps) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12 ${reversed ? 'md:grid-flow-dense' : ''}`}>
      <div>
        <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
          {title}
        </h2>
        {description && (
          <p className="text-lg text-muted-foreground mb-6">
            {description}
          </p>
        )}
        {children}
      </div>
      <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden shadow-lg">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover"
        />
      </div>
    </div>
  )
}
