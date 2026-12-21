'use client'
import { Avatar, AvatarFallback, AvatarImage } from '@kerdosui/react'

export default function AvatarDemo() {
  return (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarImage src="https://github.com/bhaskarvilles.png" alt="@bhaskarvilles" />
        <AvatarFallback>BV</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>KU</AvatarFallback>
      </Avatar>
    </div>
  )
}
