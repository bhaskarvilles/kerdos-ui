'use client'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@kerdosui/react'

export default function AccordionDemo() {
  return (
    <Accordion type="single" collapsible className="w-full max-w-md" defaultValue="item-1">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes. It follows the WAI-ARIA accordion pattern.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Is it styled?</AccordionTrigger>
        <AccordionContent>Yes. It uses your theme tokens and works with every Kerdos theme.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Is it animated?</AccordionTrigger>
        <AccordionContent>Yes. Content slides open and closed with a CSS animation.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
