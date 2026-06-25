'use client'

/** Plain image that hides itself on load error, letting a gradient parent show through. */
export default function SafeImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
    />
  )
}
