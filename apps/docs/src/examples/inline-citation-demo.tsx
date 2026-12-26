'use client'

import { InlineCitation } from '@kerdosui/react'

export default function InlineCitationDemo() {
  return (
    <p className="max-w-lg text-sm leading-7">
      <InlineCitation
        sources={[
          {
            href: 'https://ui.kerdos.in/docs/theming',
            title: 'Theming',
            description: 'Colors are stored as bare HSL channels, so every utility supports opacity.',
          },
          { href: 'https://tailwindcss.com/docs/theme', title: 'Theme variables' },
        ]}
      >
        Kerdos UI themes are plain CSS variables that Tailwind maps to color utilities.
      </InlineCitation>{' '}
      <InlineCitation sources={[{ href: 'https://www.w3.org/WAI/ARIA/apg/', title: 'ARIA Authoring Practices' }]}>
        Interactive parts follow the ARIA Authoring Practices.
      </InlineCitation>
    </p>
  )
}
