'use client'
import { Button, toast } from '@kerdosui/react'

export default function SonnerDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button
        variant="outline"
        onClick={() =>
          toast('Event has been created', {
            description: 'Sunday, December 22 at 9:00 AM',
            action: { label: 'Undo', onClick: () => toast('Undone') },
          })
        }
      >
        Show toast
      </Button>
      <Button variant="outline" onClick={() => toast.success('Changes saved')}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.error('Something went wrong')}>
        Error
      </Button>
    </div>
  )
}
