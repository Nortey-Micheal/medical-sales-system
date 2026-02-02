'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, AlertTriangle, ShoppingCart, DollarSign, Bell } from 'lucide-react'

const dashboardData = {
  totalProducts: 245,
  lowStockItems: 12,
  todaysSales: 8,
  monthlyRevenue: 124500,
}

const chartData = [
  { name: 'Mon', sales: 4200, revenue: 24000 },
  { name: 'Tue', sales: 3800, revenue: 22000 },
  { name: 'Wed', sales: 5200, revenue: 28500 },
  { name: 'Thu', sales: 4900, revenue: 26000 },
  { name: 'Fri', sales: 6100, revenue: 32500 },
  { name: 'Sat', sales: 5800, revenue: 31000 },
  { name: 'Sun', sales: 4300, revenue: 23500 },
]

const recentTransactions = [
  { id: 'INV-001', customer: 'City Hospital', amount: 3450, date: 'Today 2:30 PM', status: 'Completed' },
  { id: 'INV-002', customer: 'Medical Clinic', amount: 1200, date: 'Today 1:15 PM', status: 'Completed' },
  { id: 'INV-003', customer: 'Health Center', amount: 5600, date: 'Yesterday 4:45 PM', status: 'Pending' },
  { id: 'INV-004', customer: 'Pharmacy Plus', amount: 890, date: 'Yesterday 2:20 PM', status: 'Completed' },
  { id: 'INV-005', customer: 'Diagnostic Lab', amount: 2340, date: '2 days ago', status: 'Completed' },
]

const lowStockAlerts = [
  { id: 1, product: 'Surgical Gloves (Size L)', quantity: 50, threshold: 100 },
  { id: 2, product: 'Stethoscope Premium', quantity: 3, threshold: 5 },
  { id: 3, product: 'Blood Pressure Monitor', quantity: 8, threshold: 15 },
]

export default function DashboardPage() {
  const StatCard = ({ title, value, change, icon: Icon }: any) => (
    <Card className="border-border">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-primary" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
          <TrendingUp className="h-3 w-3 text-primary" />
          {change}
        </p>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Products"
          value={dashboardData.totalProducts}
          change="+5 from last month"
          icon={ShoppingCart}
        />
        <StatCard
          title="Low Stock Items"
          value={dashboardData.lowStockItems}
          change="12 require attention"
          icon={AlertTriangle}
        />
        <StatCard
          title="Today's Sales"
          value={dashboardData.todaysSales}
          change="3 more than yesterday"
          icon={ShoppingCart}
        />
        <StatCard
          title="Monthly Revenue"
          value={`$${dashboardData.monthlyRevenue.toLocaleString()}`}
          change="+12.5% from last month"
          icon={DollarSign}
        />
      </div>

      {/* Low Stock Alerts */}
      {lowStockAlerts.length > 0 && (
        <Alert className="border-orange-200 bg-orange-50">
          <Bell className="h-4 w-4 text-orange-600" />
          <AlertTitle className="text-orange-900">Stock Alerts</AlertTitle>
          <AlertDescription className="text-orange-800">
            <div className="mt-2 space-y-1 text-sm">
              {lowStockAlerts.map((alert) => (
                <div key={alert.id} className="flex justify-between items-center">
                  <span>{alert.product}</span>
                  <span className="font-semibold">{alert.quantity} / {alert.threshold}</span>
                </div>
              ))}
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Sales This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="sales" fill="#0066cc" name="Units Sold" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#8cc34a"
                  name="Revenue ($)"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead>Invoice</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentTransactions.map((transaction) => (
                <TableRow key={transaction.id} className="border-border hover:bg-muted/50">
                  <TableCell className="font-medium text-primary">{transaction.id}</TableCell>
                  <TableCell>{transaction.customer}</TableCell>
                  <TableCell className="text-right font-semibold">
                    ${transaction.amount.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{transaction.date}</TableCell>
                  <TableCell>
                    <Badge
                      variant={transaction.status === 'Completed' ? 'default' : 'outline'}
                      className={
                        transaction.status === 'Completed'
                          ? 'bg-green-100 text-green-800 border-green-300'
                          : 'border-yellow-300 text-yellow-800'
                      }
                    >
                      {transaction.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
