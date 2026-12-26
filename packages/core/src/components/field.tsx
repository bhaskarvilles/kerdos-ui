/**
 * Field Component
 * Layout for a label, control, description and error, plus grouping with fieldsets
 */
import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/utils'
import { Label } from './label'
import { Separator } from './separator'

/** Groups related fields under a legend, using a real `<fieldset>` */
export const FieldSet = React.forwardRef<HTMLFieldSetElement, React.FieldsetHTMLAttributes<HTMLFieldSetElement>>(
  ({ className, ...props }, ref) => (
    <fieldset ref={ref} className={cn('flex flex-col gap-6 border-0 p-0', className)} {...props} />
  )
)
FieldSet.displayName = 'FieldSet'

/** Title of a FieldSet */
export const FieldLegend = React.forwardRef<
  HTMLLegendElement,
  React.HTMLAttributes<HTMLLegendElement> & { variant?: 'legend' | 'label' }
>(({ className, variant = 'legend', ...props }, ref) => (
  <legend ref={ref} className={cn('mb-3 font-medium', variant === 'legend' ? 'text-base' : 'text-sm', className)} {...props} />
))
FieldLegend.displayName = 'FieldLegend'

/** Vertical stack of fields */
export const FieldGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn('flex w-full flex-col gap-6', className)} {...props} />
)
FieldGroup.displayName = 'FieldGroup'

const fieldVariants = cva('group/field flex w-full gap-2 data-[invalid=true]:text-destructive', {
  variants: {
    orientation: {
      vertical: 'flex-col',
      horizontal: 'flex-row items-center [&>[data-slot=field-label]]:flex-auto',
      responsive: 'flex-col sm:flex-row sm:items-center sm:[&>[data-slot=field-label]]:flex-auto',
    },
  },
  defaultVariants: { orientation: 'vertical' },
})

export interface FieldProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof fieldVariants> {
  /** Mark the field as invalid. Colors the label and description. */
  invalid?: boolean
}

/**
 * One field: label, control, description, error.
 *
 * @example
 * ```tsx
 * <Field>
 *   <FieldLabel htmlFor="email">Email</FieldLabel>
 *   <Input id="email" aria-describedby="email-help" />
 *   <FieldDescription id="email-help">We never share it.</FieldDescription>
 * </Field>
 * ```
 */
export const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  ({ className, orientation, invalid, ...props }, ref) => (
    <div
      ref={ref}
      role="group"
      data-slot="field"
      data-invalid={invalid || undefined}
      data-orientation={orientation ?? 'vertical'}
      className={cn(fieldVariants({ orientation }), className)}
      {...props}
    />
  )
)
Field.displayName = 'Field'

/** Wraps the label and description when the control sits beside them */
export const FieldContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn('flex flex-1 flex-col gap-1.5 leading-snug', className)} {...props} />
)
FieldContent.displayName = 'FieldContent'

/** The field's label */
export const FieldLabel = React.forwardRef<React.ElementRef<typeof Label>, React.ComponentPropsWithoutRef<typeof Label>>(
  ({ className, ...props }, ref) => (
    <Label ref={ref} data-slot="field-label" className={cn('group-data-[invalid=true]/field:text-destructive', className)} {...props} />
  )
)
FieldLabel.displayName = 'FieldLabel'

/** A title that is not tied to a control, for example above a group of checkboxes */
export const FieldTitle = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn('text-sm font-medium leading-snug', className)} {...props} />
)
FieldTitle.displayName = 'FieldTitle'

/** Helper text. Point the control's `aria-describedby` at its id. */
export const FieldDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn('text-sm font-normal leading-normal text-muted-foreground group-data-[invalid=true]/field:text-destructive', className)} {...props} />
  )
)
FieldDescription.displayName = 'FieldDescription'

export interface FieldErrorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Messages to show. Duplicates are removed. Renders nothing when empty. */
  errors?: Array<{ message?: string } | string | undefined>
}

/** Validation message, announced to screen readers */
export const FieldError = React.forwardRef<HTMLDivElement, FieldErrorProps>(({ className, errors, children, ...props }, ref) => {
  const messages = [...new Set((errors ?? []).map((e) => (typeof e === 'string' ? e : e?.message)).filter(Boolean) as string[])]
  const content = children ?? (messages.length === 1 ? messages[0] : messages.length > 1 ? (
    <ul className="ml-4 list-disc">{messages.map((m) => <li key={m}>{m}</li>)}</ul>
  ) : null)
  if (!content) return null
  return (
    <div ref={ref} role="alert" className={cn('text-sm font-normal text-destructive', className)} {...props}>
      {content}
    </div>
  )
})
FieldError.displayName = 'FieldError'

/** A divider between fields, with optional text such as "or" */
export const FieldSeparator = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn('relative -my-2 flex h-5 items-center text-sm', className)} {...props}>
      <Separator className="absolute inset-0 top-1/2" />
      {children && <span className="relative mx-auto block w-fit bg-background px-2 text-muted-foreground">{children}</span>}
    </div>
  )
)
FieldSeparator.displayName = 'FieldSeparator'

export { fieldVariants }
