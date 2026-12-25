import { Tabs, TabsContent, TabsList, TabsTrigger } from '@kerdosui/react'
import { getBlockSource, type BlockMeta } from '@/lib/blocks'
import { cliCommands } from '@/lib/install-commands'
import { CodeBlock } from './code-block'
import { InstallTabs } from './install-tabs'
import { H2, P } from './prose'

/** One block: live preview, the installable source and the CLI command */
export async function BlockPreview({ block }: { block: BlockMeta }) {
  const Block = (await import(`@/blocks/${block.slug}`)).default as React.ComponentType
  const source = getBlockSource(block.slug)

  return (
    <section className="scroll-mt-20 border-b pb-12 last:border-b-0">
      <H2 className="border-b-0 pb-0">{block.title}</H2>
      <P className="text-muted-foreground">{block.description}</P>
      <Tabs defaultValue="preview" className="mt-4">
        <TabsList>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
          <TabsTrigger value="install">Install</TabsTrigger>
        </TabsList>
        <TabsContent value="preview" className="mt-3">
          <div
            className={
              'overflow-auto rounded-xl border bg-muted/30 p-4 md:p-8 ' +
              (block.align === 'start' ? '' : 'flex justify-center')
            }
          >
            <Block />
          </div>
        </TabsContent>
        <TabsContent value="code" className="mt-3">
          <CodeBlock code={source} className="my-0" maxHeight="560px" />
        </TabsContent>
        <TabsContent value="install" className="mt-3">
          <InstallTabs commands={cliCommands(`add ${block.slug}`)} />
          <P className="text-sm text-muted-foreground">
            Copies the block into your components folder along with every component it uses. Run{' '}
            <code className="font-mono text-xs">init</code> first.
          </P>
        </TabsContent>
      </Tabs>
    </section>
  )
}
