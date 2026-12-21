'use client'
import { CalendarDays } from 'lucide-react'
import {
  Avatar,
  AvatarFallback,
  Button,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@kerdosui/react'

export default function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link">@kerdosui</Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        <div className="flex gap-4">
          <Avatar>
            <AvatarFallback>KU</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">@kerdosui</h4>
            <p className="text-sm">The Advantage Stack: UI for teams that ship the future.</p>
            <div className="flex items-center pt-2 text-xs text-muted-foreground">
              <CalendarDays className="mr-2 h-4 w-4 opacity-70" />
              Joined December 2026
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
