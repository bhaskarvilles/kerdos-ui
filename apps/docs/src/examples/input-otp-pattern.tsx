'use client'
import { InputOTP, InputOTPGroup, InputOTPSlot, REGEXP_ONLY_DIGITS_AND_CHARS } from '@kerdosui/react'

export default function InputOTPPattern() {
  return (
    <InputOTP maxLength={4} pattern={REGEXP_ONLY_DIGITS_AND_CHARS} aria-label="Invite code">
      <InputOTPGroup>
        {[0, 1, 2, 3].map((i) => (
          <InputOTPSlot key={i} index={i} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  )
}
