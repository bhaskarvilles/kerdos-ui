'use client'
import { Slider } from '@kerdosui/react'

export default function SliderDemo() {
  return <Slider defaultValue={[50]} max={100} step={1} className="w-[60%]" aria-label="Volume" />
}
