'use client'
import { Calculator, Calendar, CreditCard, Settings, Smile, User } from 'lucide-react'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@kerdosui/react'

export default function CommandDemo() {
  return (
    <Command className="w-full max-w-md rounded-lg border shadow-md">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem><Calendar />Calendar</CommandItem>
          <CommandItem><Smile />Search Emoji</CommandItem>
          <CommandItem disabled><Calculator />Calculator</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem><User />Profile<CommandShortcut>⌘P</CommandShortcut></CommandItem>
          <CommandItem><CreditCard />Billing<CommandShortcut>⌘B</CommandShortcut></CommandItem>
          <CommandItem><Settings />Settings<CommandShortcut>⌘S</CommandShortcut></CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
