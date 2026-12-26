'use client'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@kerdosui/react'

export default function CarouselMultiple() {
  return (
    <div className="w-full max-w-md px-12">
      <Carousel aria-label="Cards" opts={{ align: 'start' }}>
        <CarouselContent>
          {Array.from({ length: 8 }, (_, i) => (
            <CarouselItem key={i} className="basis-1/2 lg:basis-1/3">
              <div className="flex aspect-square items-center justify-center rounded-lg border bg-card p-4">
                <span className="text-2xl font-semibold">{i + 1}</span>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}
