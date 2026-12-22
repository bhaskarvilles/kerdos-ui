import { Tabs, TabsContent, TabsList, TabsTrigger } from '@kerdosui/react'
import { cliCommands, installCommands } from '@/lib/install-commands'
import { InstallTabs } from './install-tabs'
import { P } from './prose'

/** Install section with a CLI tab (copies the source) and a package tab */
export function ComponentInstall({ items, inPackage = true }: { items: string[]; inPackage?: boolean }) {
  return (
    <Tabs defaultValue="cli" className="mt-4">
      <TabsList>
        <TabsTrigger value="cli">CLI</TabsTrigger>
        {inPackage && <TabsTrigger value="package">Package</TabsTrigger>}
      </TabsList>
      <TabsContent value="cli" className="mt-3">
        <InstallTabs commands={cliCommands(`add ${items.join(' ')}`)} />
        <P className="text-sm text-muted-foreground">
          Copies the source into your project and installs what it needs. Run{' '}
          <code className="font-mono text-xs">init</code> first if you have not.
        </P>
      </TabsContent>
      {inPackage && (
        <TabsContent value="package" className="mt-3">
          <InstallTabs commands={installCommands('@kerdosui/react')} />
        </TabsContent>
      )}
    </Tabs>
  )
}
