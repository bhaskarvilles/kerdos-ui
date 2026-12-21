'use client'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@kerdosui/react'

export default function AccordionMultiple() {
  return (
    <Accordion type="multiple" className="w-full max-w-md" defaultValue={['a', 'b']}>
      <AccordionItem value="a">
        <AccordionTrigger>Shipping</AccordionTrigger>
        <AccordionContent>Orders ship within two business days.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Returns</AccordionTrigger>
        <AccordionContent>Return anything within 30 days.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
