'use client'
import { DataTable, DataTableColumnHeader, createSelectColumn, type ColumnDef } from '@kerdosui/react'

interface Payment {
  id: string
  email: string
  status: 'pending' | 'processing' | 'success' | 'failed'
  amount: number
}

const statuses: Payment['status'][] = ['pending', 'processing', 'success', 'failed']
const payments: Payment[] = Array.from({ length: 37 }, (_, i) => ({
  id: `pay_${1000 + i}`,
  email: `${['ada', 'grace', 'linus', 'alan', 'margaret'][i % 5]}${i}@example.com`,
  status: statuses[(i * 7) % 4],
  amount: 20 + ((i * 53) % 480),
}))

const columns: ColumnDef<Payment>[] = [
  createSelectColumn<Payment>(),
  { accessorKey: 'status', header: 'Status', cell: ({ row }) => <span className="capitalize">{row.getValue('status')}</span> },
  {
    accessorKey: 'email',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Email" />,
  },
  {
    accessorKey: 'amount',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Amount" className="justify-end" />,
    cell: ({ row }) => (
      <div className="text-right font-medium">
        {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(row.getValue('amount'))}
      </div>
    ),
  },
]

export default function DataTableDemo() {
  return (
    <div className="w-full">
      <DataTable
        columns={columns}
        data={payments}
        getRowId={(row) => row.id}
        filterColumn="email"
        filterPlaceholder="Filter emails..."
        caption="Payments"
        pageSize={5}
        pageSizeOptions={[5, 10, 20]}
      />
    </div>
  )
}
