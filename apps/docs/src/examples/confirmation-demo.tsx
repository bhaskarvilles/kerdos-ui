'use client'

import * as React from 'react'
import { Button, Confirmation, type ConfirmationState } from '@kerdosui/react'

export default function ConfirmationDemo() {
  const [state, setState] = React.useState<ConfirmationState>('pending')
  return (
    <div className="w-full max-w-lg space-y-3">
      <Confirmation
        title="Run a command in your terminal?"
        description={
          <>
            The agent wants to run <code>pnpm add @kerdosui/react</code> in <code>apps/web</code>.
          </>
        }
        state={state}
        onApprove={() => setState('approved')}
        onReject={() => setState('rejected')}
        approvedText="Approved. Running the command."
        rejectedText="Rejected. The agent will ask what to do instead."
      />
      {state !== 'pending' && (
        <Button variant="outline" size="sm" onClick={() => setState('pending')}>
          Reset
        </Button>
      )}
    </div>
  )
}
