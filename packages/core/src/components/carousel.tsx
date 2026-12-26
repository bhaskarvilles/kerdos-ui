/**
 * Carousel Component
 * A swipeable, keyboard-friendly slider built on Embla
 */
'use client'

import * as React from 'react'
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { cn } from '../lib/utils'
import { Button } from './button'

type EmblaHook = UseEmblaCarouselType
export type CarouselApi = EmblaHook[1]
type CarouselOptions = Parameters<typeof useEmblaCarousel>[0]
type CarouselPlugin = NonNullable<Parameters<typeof useEmblaCarousel>[1]>

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Embla options, such as `{ loop: true, align: 'start' }` */
  opts?: CarouselOptions
  /** Embla plugins, such as autoplay */
  plugins?: CarouselPlugin
  /**
   * Scroll direction
   * @default 'horizontal'
   */
  orientation?: 'horizontal' | 'vertical'
  /** Receives the Embla API once it is ready */
  setApi?: (api: CarouselApi) => void
}

interface CarouselContextValue {
  viewportRef: EmblaHook[0]
  api: CarouselApi
  orientation: 'horizontal' | 'vertical'
  scrollPrev: () => void
  scrollNext: () => void
  canScrollPrev: boolean
  canScrollNext: boolean
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null)

export function useCarousel() {
  const ctx = React.useContext(CarouselContext)
  if (!ctx) throw new Error('useCarousel must be used inside <Carousel>')
  return ctx
}

/**
 * Carousel
 *
 * @example
 * ```tsx
 * <Carousel className="w-full max-w-xs">
 *   <CarouselContent>
 *     <CarouselItem>Slide 1</CarouselItem>
 *     <CarouselItem>Slide 2</CarouselItem>
 *   </CarouselContent>
 *   <CarouselPrevious />
 *   <CarouselNext />
 * </Carousel>
 * ```
 */
export const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  ({ orientation = 'horizontal', opts, setApi, plugins, className, children, onKeyDownCapture, ...props }, ref) => {
    const [viewportRef, api] = useEmblaCarousel({ ...opts, axis: orientation === 'horizontal' ? 'x' : 'y' }, plugins)
    const [canScrollPrev, setCanScrollPrev] = React.useState(false)
    const [canScrollNext, setCanScrollNext] = React.useState(false)

    const sync = React.useCallback((embla: CarouselApi) => {
      if (!embla) return
      setCanScrollPrev(embla.canScrollPrev())
      setCanScrollNext(embla.canScrollNext())
    }, [])

    React.useEffect(() => {
      if (!api) return
      setApi?.(api)
      sync(api)
      api.on('reInit', sync).on('select', sync)
      return () => {
        api.off('select', sync)
      }
    }, [api, sync, setApi])

    const scrollPrev = React.useCallback(() => api?.scrollPrev(), [api])
    const scrollNext = React.useCallback(() => api?.scrollNext(), [api])

    return (
      <CarouselContext.Provider value={{ viewportRef, api, orientation, scrollPrev, scrollNext, canScrollPrev, canScrollNext }}>
        <div
          ref={ref}
          role="region"
          aria-roledescription="carousel"
          className={cn('relative', className)}
          onKeyDownCapture={(event) => {
            onKeyDownCapture?.(event)
            const prev = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp'
            const next = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown'
            if (event.key === prev) {
              event.preventDefault()
              scrollPrev()
            } else if (event.key === next) {
              event.preventDefault()
              scrollNext()
            }
          }}
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    )
  }
)
Carousel.displayName = 'Carousel'

/** The track that holds the slides */
export const CarouselContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { viewportRef, orientation } = useCarousel()
    return (
      <div ref={viewportRef} className="overflow-hidden">
        <div ref={ref} className={cn('flex', orientation === 'horizontal' ? '-ml-4' : '-mt-4 flex-col', className)} {...props} />
      </div>
    )
  }
)
CarouselContent.displayName = 'CarouselContent'

/** One slide. Set its width with a `basis-*` class to show several at once. */
export const CarouselItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { orientation } = useCarousel()
    return (
      <div
        ref={ref}
        role="group"
        aria-roledescription="slide"
        className={cn('min-w-0 shrink-0 grow-0 basis-full', orientation === 'horizontal' ? 'pl-4' : 'pt-4', className)}
        {...props}
      />
    )
  }
)
CarouselItem.displayName = 'CarouselItem'

/** Button to the previous slide */
export const CarouselPrevious = React.forwardRef<HTMLButtonElement, React.ComponentPropsWithoutRef<typeof Button>>(
  ({ className, variant = 'outline', size = 'icon', ...props }, ref) => {
    const { orientation, scrollPrev, canScrollPrev } = useCarousel()
    return (
      <Button
        ref={ref}
        type="button"
        variant={variant}
        size={size}
        disabled={!canScrollPrev}
        onClick={scrollPrev}
        className={cn(
          'absolute h-8 w-8 rounded-full',
          orientation === 'horizontal' ? '-left-12 top-1/2 -translate-y-1/2' : '-top-12 left-1/2 -translate-x-1/2 rotate-90',
          className
        )}
        {...props}
      >
        <ArrowLeft className="h-4 w-4" />
        <span className="sr-only">Previous slide</span>
      </Button>
    )
  }
)
CarouselPrevious.displayName = 'CarouselPrevious'

/** Button to the next slide */
export const CarouselNext = React.forwardRef<HTMLButtonElement, React.ComponentPropsWithoutRef<typeof Button>>(
  ({ className, variant = 'outline', size = 'icon', ...props }, ref) => {
    const { orientation, scrollNext, canScrollNext } = useCarousel()
    return (
      <Button
        ref={ref}
        type="button"
        variant={variant}
        size={size}
        disabled={!canScrollNext}
        onClick={scrollNext}
        className={cn(
          'absolute h-8 w-8 rounded-full',
          orientation === 'horizontal' ? '-right-12 top-1/2 -translate-y-1/2' : '-bottom-12 left-1/2 -translate-x-1/2 rotate-90',
          className
        )}
        {...props}
      >
        <ArrowRight className="h-4 w-4" />
        <span className="sr-only">Next slide</span>
      </Button>
    )
  }
)
CarouselNext.displayName = 'CarouselNext'

/** Row of dots, one per slide. The current slide is marked with aria-current. */
export const CarouselDots = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { api } = useCarousel()
    const [count, setCount] = React.useState(0)
    const [selected, setSelected] = React.useState(0)

    React.useEffect(() => {
      if (!api) return
      const update = () => {
        setCount(api.scrollSnapList().length)
        setSelected(api.selectedScrollSnap())
      }
      update()
      api.on('select', update).on('reInit', update)
      return () => {
        api.off('select', update)
        api.off('reInit', update)
      }
    }, [api])

    if (count < 2) return null
    return (
      <div ref={ref} className={cn('mt-4 flex justify-center gap-2', className)} {...props}>
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === selected ? 'true' : undefined}
            onClick={() => api?.scrollTo(i)}
            className={cn(
              'h-2 rounded-full transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring',
              i === selected ? 'w-6 bg-primary' : 'w-2 bg-muted-foreground/40 hover:bg-muted-foreground/70'
            )}
          />
        ))}
      </div>
    )
  }
)
CarouselDots.displayName = 'CarouselDots'
