'use client'
import * as React from 'react'
import { Label, Slider } from '@kerdosui/react'

export default function SliderRange() {
  const [price, setPrice] = React.useState([25, 75])
  return (
    <div className="grid w-[60%] gap-3">
      <div className="flex items-center justify-between">
        <Label>Price range</Label>
        <span className="text-sm text-muted-foreground">
          ${price[0]} - ${price[1]}
        </span>
      </div>
      <Slider value={price} onValueChange={setPrice} max={100} step={1} minStepsBetweenThumbs={5} aria-label="Price range" />
    </div>
  )
}
