'use client'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@kerdosui/react'

export default function SelectDemo() {
  return (
    <Select>
      <SelectTrigger className="w-[220px]">
        <SelectValue placeholder="Select a theme" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="kerdos">Kerdos</SelectItem>
        <SelectItem value="obsidian">Obsidian</SelectItem>
        <SelectItem value="aurelius">Aurelius</SelectItem>
        <SelectItem value="helios">Helios</SelectItem>
        <SelectItem value="verdant">Verdant</SelectItem>
      </SelectContent>
    </Select>
  )
}
