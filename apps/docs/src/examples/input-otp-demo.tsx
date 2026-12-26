'use client'
import * as React from 'react'
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@kerdosui/react'

export default function InputOTPDemo() {
  const [value, setValue] = React.useState('')
  const [status, setStatus] = React.useState('')

  return (
    <div className="grid justify-items-center gap-3">
      <InputOTP
        maxLength={6}
        value={value}
        onChange={(v) => {
          setValue(v)
          setStatus('')
        }}
        onComplete={(code) => setStatus(`Verifying ${code}...`)}
        aria-label="Verification code"
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {status || 'Enter the 6 digit code. You can paste it too.'}
      </p>
    </div>
  )
}
