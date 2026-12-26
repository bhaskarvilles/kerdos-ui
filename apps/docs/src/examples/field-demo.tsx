'use client'
import {
  Button,
  Checkbox,
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  Input,
  NativeSelect,
  NativeSelectOption,
  Textarea,
} from '@kerdosui/react'

export default function FieldDemo() {
  return (
    <form className="w-full max-w-md" onSubmit={(e) => e.preventDefault()}>
      <FieldGroup>
        <FieldSet>
          <FieldLegend>Payment method</FieldLegend>
          <FieldDescription>All transactions are secure and encrypted.</FieldDescription>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="card-name">Name on card</FieldLabel>
              <Input id="card-name" placeholder="Ada Lovelace" />
            </Field>
            <Field>
              <FieldLabel htmlFor="card-number">Card number</FieldLabel>
              <Input id="card-number" placeholder="1234 5678 9012 3456" aria-describedby="card-number-help" />
              <FieldDescription id="card-number-help">Enter your 16 digit card number.</FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="card-month">Month</FieldLabel>
              <NativeSelect id="card-month" defaultValue="" className="w-full">
                <NativeSelectOption value="" disabled>
                  MM
                </NativeSelectOption>
                {Array.from({ length: 12 }, (_, i) => (
                  <NativeSelectOption key={i} value={String(i + 1)}>
                    {String(i + 1).padStart(2, '0')}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </Field>
          </FieldGroup>
        </FieldSet>
        <FieldSeparator />
        <FieldSet>
          <FieldLegend>Billing address</FieldLegend>
          <Field orientation="horizontal">
            <Checkbox id="same-address" defaultChecked />
            <FieldContent>
              <FieldLabel htmlFor="same-address">Same as shipping address</FieldLabel>
            </FieldContent>
          </Field>
        </FieldSet>
        <Field>
          <FieldLabel htmlFor="comments">Comments</FieldLabel>
          <Textarea id="comments" placeholder="Add any additional comments" />
        </Field>
        <Field orientation="horizontal">
          <Button type="submit">Submit</Button>
          <Button type="button" variant="outline">
            Cancel
          </Button>
        </Field>
      </FieldGroup>
    </form>
  )
}
