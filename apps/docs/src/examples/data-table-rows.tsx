'use client'
import { MoreHorizontal } from 'lucide-react'
import {
  Badge,
  Button,
  DataTable,
  DataTableColumnHeader,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  type ColumnDef,
} from '@kerdosui/react'

interface User {
  id: string
  name: string
  role: 'Admin' | 'Editor' | 'Viewer'
  active: boolean
}

const users: User[] = [
  { id: '1', name: 'Ada Lovelace', role: 'Admin', active: true },
  { id: '2', name: 'Grace Hopper', role: 'Editor', active: true },
  { id: '3', name: 'Linus Torvalds', role: 'Viewer', active: false },
  { id: '4', name: 'Alan Turing', role: 'Editor', active: true },
  { id: '5', name: 'Margaret Hamilton', role: 'Admin', active: false },
  { id: '6', name: 'Dennis Ritchie', role: 'Viewer', active: true },
]

const columns: ColumnDef<User>[] = [
  { accessorKey: 'name', header: ({ column }) => <DataTableColumnHeader column={column} title="Name" /> },
  { accessorKey: 'role', header: 'Role' },
  {
    accessorKey: 'active',
    header: 'Status',
    cell: ({ row }) => (row.original.active ? <Badge>Active</Badge> : <Badge variant="outline">Inactive</Badge>),
  },
  {
    id: 'actions',
    enableHiding: false,
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8" aria-label={`Actions for ${row.original.name}`}>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem onSelect={() => navigator.clipboard?.writeText(row.original.id)}>Copy ID</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuItem>Deactivate</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
]

export default function DataTableRows() {
  return (
    <div className="w-full">
      <DataTable columns={columns} data={users} filterColumn="name" filterPlaceholder="Search people..." />
    </div>
  )
}
