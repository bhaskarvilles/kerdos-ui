'use client'
import * as React from 'react'
import {
  DataTable,
  DataTableColumnHeader,
  type ColumnDef,
  type DataTableServerState,
} from '@kerdosui/react'

interface Order {
  id: string
  customer: string
  total: number
}

// A pretend database of 237 orders
const all: Order[] = Array.from({ length: 237 }, (_, i) => ({
  id: `ORD-${String(1000 + i)}`,
  customer: ['Ada', 'Grace', 'Linus', 'Alan', 'Margaret', 'Dennis'][i % 6] + ` ${['Lovelace', 'Hopper', 'Torvalds', 'Turing', 'Hamilton', 'Ritchie'][(i * 5) % 6]}`,
  total: 20 + ((i * 97) % 900),
}))

// Stands in for GET /api/orders?page=&pageSize=&sort=&q=
async function fetchOrders({ pageIndex, pageSize, sorting, filter }: DataTableServerState) {
  await new Promise((resolve) => setTimeout(resolve, 400))
  let rows = all.filter((o) => o.customer.toLowerCase().includes(filter.toLowerCase()))
  const sort = sorting[0]
  if (sort) {
    const key = sort.id as keyof Order
    rows = [...rows].sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0) * (sort.desc ? -1 : 1))
  }
  return { rows: rows.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize), total: rows.length }
}

const columns: ColumnDef<Order>[] = [
  { accessorKey: 'id', header: 'Order' },
  { accessorKey: 'customer', header: ({ column }) => <DataTableColumnHeader column={column} title="Customer" /> },
  {
    accessorKey: 'total',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Total" className="justify-end" />,
    cell: ({ row }) => <div className="text-right font-medium">${row.original.total.toLocaleString()}</div>,
  },
]

export default function DataTableServer() {
  const [state, setState] = React.useState<DataTableServerState>({ pageIndex: 0, pageSize: 5, sorting: [], filter: '' })
  const [data, setData] = React.useState<{ rows: Order[]; total: number }>({ rows: [], total: 0 })
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    let cancelled = false
    setLoading(true)
    fetchOrders(state).then((result) => {
      if (cancelled) return // a newer request replaced this one
      setData(result)
      setLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [state])

  return (
    <div className="w-full">
      <DataTable
        columns={columns}
        data={data.rows}
        getRowId={(row) => row.id}
        filterColumn="customer"
        filterPlaceholder="Search customers..."
        pageSizeOptions={[5, 10, 25]}
        columnToggle={false}
        caption="Orders"
        server={{ state, onStateChange: setState, rowCount: data.total, loading }}
      />
    </div>
  )
}
