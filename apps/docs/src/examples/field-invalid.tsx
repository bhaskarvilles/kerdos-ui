'use client'
import * as React from 'react'
import { Field, FieldDescription, FieldError, FieldLabel, Input } from '@kerdosui/react'

export default function FieldInvalid() {
  const [email, setEmail] = React.useState('ada@')
  const valid = /^\S+@\S+\.\S+$/.test(email)

  return (
    <Field invalid={!valid} className="max-w-sm">
      <FieldLabel htmlFor="field-email">Email</FieldLabel>
      <Input
        id="field-email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-invalid={!valid}
        aria-describedby="field-email-help field-email-error"
      />
      <FieldDescription id="field-email-help">We will send a receipt here.</FieldDescription>
      <FieldError id="field-email-error" errors={valid ? [] : ['Enter a valid email address.']} />
    </Field>
  )
}
