/**
 * Dashboard Shell Block
 * Sidebar, header with a user menu, stat cards, an area chart and a recent orders table
 */
'use client'

import * as React from 'react'
import { BarChart3, CreditCard, DollarSign, Home, LogOut, Package, Settings, Users } from 'lucide-react'
import {
  Avatar,
  AvatarFallback,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Chart,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  StatCard,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@kerdosui/react'

const nav = [
  { label: 'Overview', icon: Home },
  { label: 'Analytics', icon: BarChart3 },
  { label: 'Customers', icon: Users },
  { label: 'Products', icon: Package },
  { label: 'Billing', icon: CreditCard },
  { label: 'Settings', icon: Settings },
]

const revenue = [
  { month: 'Jan', revenue: 18200, costs: 9400 },
  { month: 'Feb', revenue: 21800, costs: 10100 },
  { month: 'Mar', revenue: 19600, costs: 9800 },
  { month: 'Apr', revenue: 26400, costs: 11200 },
  { month: 'May', revenue: 29100, costs: 12000 },
  { month: 'Jun', revenue: 34800, costs: 13100 },
  { month: 'Jul', revenue: 38200, costs: 13800 },
]

const orders = [
  { id: 'ORD-7421', customer: 'Olivia Martin', status: 'Paid', total: 1999 },
  { id: 'ORD-7420', customer: 'Jackson Lee', status: 'Pending', total: 390 },
  { id: 'ORD-7419', customer: 'Isabella Nguyen', status: 'Paid', total: 2990 },
  { id: 'ORD-7418', customer: 'William Kim', status: 'Failed', total: 990 },
  { id: 'ORD-7417', customer: 'Sofia Davis', status: 'Paid', total: 3900 },
]

const currency = (value: number) => `$${value.toLocaleString()}`

export default function DashboardShell() {
  const [active, setActive] = React.useState('Overview')

  return (
    <div className="flex min-h-[640px] w-full overflow-hidden rounded-xl border bg-background text-foreground">
      <aside className="hidden w-56 shrink-0 flex-col border-r bg-card/50 p-4 md:flex">
        <div className="mb-6 flex items-center gap-2 px-2 font-semibold">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-sm text-primary-foreground">
            A
          </span>
          Acme Inc
        </div>
        <nav aria-label="Dashboard" className="grid gap-1">
          {nav.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => setActive(label)}
              aria-current={active === label ? 'page' : undefined}
              className={
                'flex items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-accent ' +
                (active === label ? 'bg-accent font-medium text-accent-foreground' : 'text-muted-foreground')
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center gap-4 border-b px-4">
          <h2 className="text-lg font-semibold">{active}</h2>
          <Input type="search" placeholder="Search..." aria-label="Search" className="ml-auto h-9 max-w-[220px]" />
          <DropdownMenu>
            <DropdownMenuTrigger className="rounded-full focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring" aria-label="AL account menu">
              <Avatar size="sm">
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Ada Lovelace</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Settings /> Settings
              </DropdownMenuItem>
              <DropdownMenuItem>
                <LogOut /> Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        <main className="flex-1 space-y-4 overflow-auto p-4">
          <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            <StatCard title="Revenue" value="$45,231" change={20.1} changeLabel="vs last month" icon={<DollarSign />} sparkline={[12, 14, 13, 18, 20, 24, 26]} />
            <StatCard title="Customers" value="2,350" change={12.4} changeLabel="vs last month" icon={<Users />} sparkline={[8, 9, 9, 12, 13, 15, 17]} />
            <StatCard title="Orders" value="12,234" change={-3.2} changeLabel="vs last month" icon={<Package />} sparkline={[20, 19, 22, 18, 17, 16, 15]} />
            <StatCard title="Churn" value="1.8%" change={-0.4} invertTrend changeLabel="vs last month" icon={<BarChart3 />} sparkline={[3, 2.8, 2.9, 2.4, 2.2, 2, 1.8]} />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Revenue and costs</CardTitle>
              <CardDescription>January to July</CardDescription>
            </CardHeader>
            <CardContent>
              <Chart
                type="area"
                data={revenue}
                xKey="month"
                height={240}
                label="Monthly revenue and costs"
                formatValue={currency}
                series={[
                  { key: 'revenue', label: 'Revenue' },
                  { key: 'costs', label: 'Costs' },
                ]}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent orders</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.customer}</TableCell>
                      <TableCell>
                        <Badge variant={order.status === 'Paid' ? 'default' : order.status === 'Failed' ? 'destructive' : 'outline'}>
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">{currency(order.total)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
