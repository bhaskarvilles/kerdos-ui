'use client'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@kerdosui/react'

export default function SelectGrouped() {
  return (
    <Select>
      <SelectTrigger className="w-[240px]">
        <SelectValue placeholder="Select a model" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fast</SelectLabel>
          <SelectItem value="small">Small</SelectItem>
          <SelectItem value="medium">Medium</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Capable</SelectLabel>
          <SelectItem value="large">Large</SelectItem>
          <SelectItem value="xl" disabled>
            Extra large (soon)
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
