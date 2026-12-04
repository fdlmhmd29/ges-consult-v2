'use client'

import React, { useRef, useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface CarouselProps {
  children: React.ReactNode[]
  autoScroll?: boolean
  autoScrollInterval?: number
  showArrows?: boolean
  showDots?: boolean
}

export function Carousel({
  children,
  autoScroll = false,
  autoScrollInterval = 5000,
  showArrows = true,
  showDots = true,
}: CarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const itemCount = React.Children.count(children)

  const checkScroll = () => {
    const container = scrollContainerRef.current
    if (!container) return

    setCanScrollLeft(container.scrollLeft > 0)
    setCanScrollRight(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 10
    )
  }

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current
    if (!container) return

    const scrollAmount = container.clientWidth + 16
    const targetScroll =
      direction === 'left'
        ? container.scrollLeft - scrollAmount
        : container.scrollLeft + scrollAmount

    container.scrollTo({
      left: targetScroll,
      behavior: 'smooth',
    })

    const itemWidth = container.scrollWidth / itemCount
    const newIndex =
      direction === 'left'
        ? Math.max(0, currentIndex - 1)
        : Math.min(itemCount - 1, currentIndex + 1)
    setCurrentIndex(newIndex)
  }

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    checkScroll()
    const handleScroll = () => checkScroll()
    container.addEventListener('scroll', handleScroll)

    return () => container.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!autoScroll) return

    const interval = setInterval(() => {
      const container = scrollContainerRef.current
      if (!container) return

      const scrollAmount = container.clientWidth + 16
      const newScroll = container.scrollLeft + scrollAmount

      if (newScroll >= container.scrollWidth - container.clientWidth - 10) {
        container.scrollTo({ left: 0, behavior: 'smooth' })
        setCurrentIndex(0)
      } else {
        container.scrollBy({
          left: scrollAmount,
          behavior: 'smooth',
        })
        setCurrentIndex((prev) => (prev + 1) % itemCount)
      }
    }, autoScrollInterval)

    return () => clearInterval(interval)
  }, [autoScroll, autoScrollInterval, itemCount])

  return (
    <div className="relative">
      {/* Carousel container */}
      <div
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide"
        style={{ scrollBehavior: 'smooth' }}
      >
        {children}
      </div>

      {/* Left arrow */}
      {showArrows && canScrollLeft && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm hover:bg-background rounded-full"
          onClick={() => scroll('left')}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
      )}

      {/* Right arrow */}
      {showArrows && canScrollRight && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm hover:bg-background rounded-full"
          onClick={() => scroll('right')}
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      )}

      {/* Dots indicator */}
      {showDots && itemCount > 1 && (
        <div className="flex justify-center gap-2 mt-4">
          {Array.from({ length: itemCount }).map((_, index) => (
            <button
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-primary w-6'
                  : 'bg-muted-foreground/30 w-2'
              }`}
              onClick={() => {
                const container = scrollContainerRef.current
                if (!container) return
                const scrollAmount = (container.scrollWidth / itemCount) * index
                container.scrollTo({ left: scrollAmount, behavior: 'smooth' })
                setCurrentIndex(index)
              }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
