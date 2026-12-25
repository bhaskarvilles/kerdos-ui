'use client'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import {
  Button,
  Checkbox,
  DatePicker,
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Textarea,
} from '@kerdosui/react'

const schema = z.object({
  role: z.string({ required_error: 'Choose a role.' }),
  plan: z.enum(['free', 'pro', 'team'], { required_error: 'Pick a plan.' }),
  start: z.date({ required_error: 'Pick a start date.' }),
  bio: z.string().max(120, 'Keep it under 120 characters.').optional(),
  newsletter: z.boolean(),
  terms: z.boolean().refine((v) => v, 'You must accept the terms.'),
})

type Values = z.infer<typeof schema>

export default function FormFields() {
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { bio: '', newsletter: false, terms: false },
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit((v) => alert(JSON.stringify(v, null, 2)))} className="w-full max-w-md space-y-5" noValidate>
        <FormField
          control={form.control}
          name="role"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Role</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="designer">Designer</SelectItem>
                  <SelectItem value="engineer">Engineer</SelectItem>
                  <SelectItem value="pm">Product manager</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="plan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Plan</FormLabel>
              <FormControl>
                <RadioGroup onValueChange={field.onChange} value={field.value} className="flex gap-4">
                  {['free', 'pro', 'team'].map((plan) => (
                    <FormItem key={plan} className="flex items-center gap-2 space-y-0">
                      <FormControl>
                        <RadioGroupItem value={plan} />
                      </FormControl>
                      <FormLabel className="font-normal capitalize">{plan}</FormLabel>
                    </FormItem>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="start"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Start date</FormLabel>
              <FormControl>
                <DatePicker value={field.value} onValueChange={field.onChange} calendarProps={{ disabled: { before: new Date() } }} />
              </FormControl>
              <FormDescription>Past dates are not available.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="bio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bio</FormLabel>
              <FormControl>
                <Textarea placeholder="A sentence about you" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="newsletter"
          render={({ field }) => (
            <FormItem className="flex items-center justify-between rounded-lg border p-3">
              <div className="space-y-0.5">
                <FormLabel>Product updates</FormLabel>
                <FormDescription>Occasional emails about new features.</FormDescription>
              </div>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="terms"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center gap-2">
                <FormControl>
                  <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
                <FormLabel className="font-normal">I accept the terms and conditions</FormLabel>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Create account</Button>
      </form>
    </Form>
  )
}
