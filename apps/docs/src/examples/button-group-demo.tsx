'use client'
import * as React from 'react'
import { AlignCenter, AlignLeft, AlignRight } from 'lucide-react'
import { Button, ButtonGroup, ButtonGroupText } from '@kerdosui/react'

export default function ButtonGroupDemo() {
  const [align, setAlign] = React.useState('left')
  const options = [
    { value: 'left', label: 'Align left', icon: AlignLeft },
    { value: 'center', label: 'Align center', icon: AlignCenter },
    { value: 'right', label: 'Align right', icon: AlignRight },
  ]
  return (
    <div className="grid gap-6">
      <ButtonGroup aria-label="Text alignment">
        {options.map(({ value, label, icon: Icon }) => (
          <Button key={value} variant={align === value ? 'secondary' : 'outline'} size="icon" aria-label={label} aria-pressed={align === value} onClick={() => setAlign(value)}>
            <Icon className="h-4 w-4" />
          </Button>
        ))}
      </ButtonGroup>
      <ButtonGroup>
        <ButtonGroupText>Zoom</ButtonGroupText>
        <Button variant="outline">-</Button>
        <Button variant="outline">100%</Button>
        <Button variant="outline">+</Button>
      </ButtonGroup>
    </div>
  )
}
