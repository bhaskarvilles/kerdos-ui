/**
 * ModelSelector Component
 * Pick an AI model from a searchable list grouped by provider
 */
/* PopoverTrigger adds aria-controls to the combobox button at runtime, which the linter cannot see. */
/* eslint-disable jsx-a11y/role-has-required-aria-props */
'use client'
import * as React from 'react'
import { Check, ChevronsUpDown } from 'lucide-react'
import { cn } from '../lib/utils'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from './command'
import { Popover, PopoverContent, PopoverTrigger } from './popover'

export interface ModelOption {
  /** Model id sent to your API, for example "claude-sonnet-4" */
  id: string
  /** Display name */
  name: string
  /** Groups the list, for example "Anthropic" */
  provider?: string
  /** One line about the model */
  description?: string
  /** Context window in tokens */
  contextWindow?: number
  /** Small labels such as "Vision" or "Reasoning" */
  tags?: string[]
  disabled?: boolean
}

export interface ModelSelectorProps {
  models: ModelOption[]
  /** Selected model id (controlled) */
  value?: string
  /** Initial model id when uncontrolled */
  defaultValue?: string
  onValueChange?: (id: string) => void
  /** @default "Select a model" */
  placeholder?: string
  /** @default "Search models..." */
  searchPlaceholder?: string
  disabled?: boolean
  id?: string
  /** @default "Model" */
  'aria-label'?: string
  className?: string
}

function contextLabel(tokens: number) {
  return `${new Intl.NumberFormat('en', { notation: 'compact' }).format(tokens)} context`
}

/**
 * Model picker
 *
 * @example
 * ```tsx
 * <ModelSelector
 *   models={[
 *     { id: 'claude-sonnet', name: 'Claude Sonnet', provider: 'Anthropic', contextWindow: 200000 },
 *     { id: 'gpt-mini', name: 'GPT mini', provider: 'OpenAI' },
 *   ]}
 *   value={model}
 *   onValueChange={setModel}
 * />
 * ```
 */
export const ModelSelector = React.forwardRef<HTMLButtonElement, ModelSelectorProps>(
  (
    {
      models,
      value: valueProp,
      defaultValue = '',
      onValueChange,
      placeholder = 'Select a model',
      searchPlaceholder = 'Search models...',
      disabled = false,
      id,
      'aria-label': ariaLabel = 'Model',
      className,
    },
    ref
  ) => {
    const [inner, setInner] = React.useState(defaultValue)
    const [open, setOpen] = React.useState(false)
    const value = valueProp ?? inner
    const selected = models.find((m) => m.id === value)

    const groups = React.useMemo(() => {
      const map = new Map<string, ModelOption[]>()
      for (const model of models) {
        const key = model.provider ?? ''
        map.set(key, [...(map.get(key) ?? []), model])
      }
      return [...map.entries()]
    }, [models])

    return (
      <Popover open={open} onOpenChange={(next) => !disabled && setOpen(next)}>
        <PopoverTrigger asChild>
          <button
            ref={ref}
            id={id}
            type="button"
            role="combobox"
            aria-expanded={open}
            aria-haspopup="listbox"
            aria-label={selected ? `${ariaLabel}: ${selected.name}` : ariaLabel}
            disabled={disabled}
            className={cn(
              'inline-flex h-8 max-w-[16rem] items-center gap-1.5 rounded-md px-2.5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50',
              className
            )}
          >
            <span className={cn('truncate', !selected && 'text-muted-foreground')}>{selected?.name ?? placeholder}</span>
            <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 opacity-50" aria-hidden="true" />
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-80 p-0" align="start">
          <Command>
            <CommandInput placeholder={searchPlaceholder} />
            <CommandList className="max-h-80">
              <CommandEmpty>No models found.</CommandEmpty>
              {groups.map(([provider, items]) => (
                <CommandGroup key={provider || 'models'} heading={provider || undefined}>
                  {items.map((model) => (
                    <CommandItem
                      key={model.id}
                      value={`${model.name} ${model.id}`}
                      keywords={[model.provider ?? '', ...(model.tags ?? [])]}
                      disabled={model.disabled}
                      onSelect={() => {
                        if (valueProp === undefined) setInner(model.id)
                        onValueChange?.(model.id)
                        setOpen(false)
                      }}
                      className="group items-start"
                    >
                      <Check
                        className={cn('mt-0.5 h-4 w-4 shrink-0', model.id === value ? 'opacity-100' : 'opacity-0')}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="truncate font-medium">{model.name}</span>
                          {model.tags?.map((tag) => (
                            <span key={tag} className="rounded-sm border px-1.5 text-[11px] text-muted-foreground group-data-[selected=true]:text-accent-foreground">
                              {tag}
                            </span>
                          ))}
                        </div>
                        {(model.description || model.contextWindow) && (
                          <div className="text-xs text-muted-foreground group-data-[selected=true]:text-accent-foreground">
                            {[model.description, model.contextWindow && contextLabel(model.contextWindow)].filter(Boolean).join(' · ')}
                          </div>
                        )}
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              ))}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    )
  }
)
ModelSelector.displayName = 'ModelSelector'
