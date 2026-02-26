"use client"

import Image from "next/image"
import { useState, useRef } from "react"
import { cn } from "@/lib/utils"

interface InteractiveImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  fill?: boolean
  className?: string
  overlayText?: string
  caption?: string
  priority?: boolean
}

export function InteractiveImage({
  src,
  alt,
  width,
  height,
  fill = false,
  className,
  overlayText,
  caption,
  priority = false,
}: InteractiveImageProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20
    setMousePosition({ x, y })
  }

  return (
    <div className="group flex flex-col items-center w-full">
      <div
        ref={containerRef}
        className={cn(
          "relative overflow-hidden rounded-2xl transition-all duration-500 ease-out w-full",
          fill && "h-full",
          isHovered ? "shadow-2xl shadow-primary/20" : "shadow-lg",
          className
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false)
          setMousePosition({ x: 0, y: 0 })
        }}
        onMouseMove={handleMouseMove}
        style={{
          transform: isHovered
            ? `perspective(1000px) rotateY(${mousePosition.x * 0.5}deg) rotateX(${-mousePosition.y * 0.5}deg) scale(1.02)`
            : "perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)",
          transition: "transform 0.3s ease-out, box-shadow 0.5s ease-out",
        }}
      >
        {fill ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            priority={priority}
            className={cn(
              "object-cover transition-transform duration-700 ease-out",
              isHovered ? "scale-110" : "scale-100"
            )}
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            width={width ?? 800}
            height={height ?? 600}
            priority={priority}
            className={cn(
              "w-full object-cover transition-transform duration-700 ease-out",
              isHovered ? "scale-110" : "scale-100"
            )}
          />
        )}
        {/* Light follow effect */}
        <div
          className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-500",
            isHovered ? "opacity-100" : "opacity-0"
          )}
          style={{
            background: `radial-gradient(circle at ${50 + mousePosition.x * 2.5}% ${50 + mousePosition.y * 2.5}%, rgba(200,149,108,0.15) 0%, transparent 60%)`,
          }}
        />
        {/* Overlay text */}
        {overlayText && (
          <div
            className={cn(
              "absolute inset-0 flex items-end justify-center bg-gradient-to-t from-foreground/60 to-transparent p-6 transition-opacity duration-500",
              isHovered ? "opacity-100" : "opacity-0"
            )}
          >
            <p className="text-center text-lg font-semibold text-card">
              {overlayText}
            </p>
          </div>
        )}
      </div>
      {caption && (
        <p className="mt-3 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
          {caption}
        </p>
      )}
    </div>
  )
}
