'use client'
import { Plus } from 'lucide-react'
import {
  Button,
  TooltipContent,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
} from '@kerdosui/react'

export default function TooltipComposed() {
  return (
    <TooltipProvider delayDuration={0}>
      <div className="flex gap-2">
        {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
          <TooltipRoot key={side}>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon" aria-label={`Tooltip ${side}`}>
                <Plus className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side={side}>Opens on the {side}</TooltipContent>
          </TooltipRoot>
        ))}
      </div>
    </TooltipProvider>
  )
}
