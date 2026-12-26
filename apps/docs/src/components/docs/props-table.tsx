import type { ApiDoc } from '@/registry/types'
import { H3, P } from './prose'

export function PropsTable({ api }: { api: ApiDoc }) {
  return (
    <div className="my-6">
      <H3>{api.name}</H3>
      {api.description && <P>{api.description}</P>}
      <div className="mt-4 overflow-x-auto rounded-lg border">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-2.5 font-medium">Prop</th>
              <th className="px-4 py-2.5 font-medium">Type</th>
              <th className="px-4 py-2.5 font-medium">Default</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {api.props.map((prop) => (
              <tr key={prop.name} className="align-top">
                <td className="px-4 py-3">
                  <code className="font-mono text-[0.85em] font-medium">{prop.name}</code>
                  <p className="mt-1 max-w-sm text-xs text-muted-foreground">{prop.description}</p>
                </td>
                <td className="px-4 py-3">
                  <code className="font-mono text-xs text-primary">{prop.type}</code>
                </td>
                <td className="px-4 py-3">
                  {prop.default ? (
                    <code className="font-mono text-xs">{prop.default}</code>
                  ) : (
                    <span className="text-muted-foreground">-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function KeyboardTable({ rows }: { rows: { keys: string; description: string }[] }) {
  return (
    <div className="my-6 overflow-x-auto rounded-lg border">
      <table className="w-full text-left text-sm">
        <thead className="border-b bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th className="px-4 py-2.5 font-medium">Key</th>
            <th className="px-4 py-2.5 font-medium">Description</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows.map((row) => (
            <tr key={row.keys}>
              <td className="whitespace-nowrap px-4 py-3">
                {row.keys.split(' / ').map((key, i) => (
                  <span key={key}>
                    {i > 0 && <span className="mx-1 text-muted-foreground">/</span>}
                    <kbd className="rounded-sm border bg-muted px-1.5 py-0.5 font-mono text-xs">{key}</kbd>
                  </span>
                ))}
              </td>
              <td className="px-4 py-3 text-muted-foreground">{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
