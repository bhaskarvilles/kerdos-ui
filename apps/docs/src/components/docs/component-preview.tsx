import { Tabs, TabsContent, TabsList, TabsTrigger } from '@kerdosui/react'
import { getExampleSource } from '@/lib/examples'
import { CodeBlock } from './code-block'
import { H3, P } from './prose'

export interface ComponentPreviewProps {
  /** Example file name in src/examples, without extension */
  name: string
  title?: string
  description?: string
  /** Center the preview. Disable for layouts that need the full width. */
  center?: boolean
}

/** Live example with Preview and Code tabs. The Code tab shows the example file itself. */
export async function ComponentPreview({ name, title, description, center = true }: ComponentPreviewProps) {
  const Example = (await import(`@/examples/${name}`)).default as React.ComponentType
  const source = await getExampleSource(name)

  return (
    <div className="my-6">
      {title && <H3>{title}</H3>}
      {description && <P>{description}</P>}
      <Tabs defaultValue="preview" className="mt-4">
        <TabsList>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <TabsContent value="preview" className="mt-3">
          <div
            className={
              'relative min-h-[320px] w-full overflow-x-auto rounded-lg border bg-background p-6 ' +
              (center ? 'flex items-center justify-center' : '')
            }
          >
            <Example />
          </div>
        </TabsContent>
        <TabsContent value="code" className="mt-3">
          <CodeBlock code={source} className="my-0" maxHeight="480px" />
        </TabsContent>
      </Tabs>
    </div>
  )
}
