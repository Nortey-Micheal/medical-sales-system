'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Plus, Eye, FileText } from 'lucide-react'
import CreateSaleModal from '@/components/sales/CreateSaleModal'
import { useRouter } from 'next/navigation'

interface Sale {
  id: string
  invoiceNumber: string
  customerName: string
  date: string
  totalAmount: number
  status: 'Completed' | 'Pending' | 'Cancelled'
  itemCount: number
}

const mockSales: Sale[] = [
  {
    id: '1',
    invoiceNumber: 'INV-001',
    customerName: 'City Hospital',
    date: '2024-01-15',
    totalAmount: 3450.00,
    status: 'Completed',
    itemCount: 3,
  },
  {
    id: '2',
    invoiceNumber: 'INV-002',
    customerName: 'Medical Clinic',
    date: '2024-01-15',
    totalAmount: 1200.00,
    status: 'Completed',
    itemCount: 2,
  },
  {
    id: '3',
    invoiceNumber: 'INV-003',
    customerName: 'Health Center',
    date: '2024-01-14',
    totalAmount: 5600.00,
    status: 'Pending',
    itemCount: 5,
  },
  {
    id: '4',
    invoiceNumber: 'INV-004',
    customerName: 'Pharmacy Plus',
    date: '2024-01-14',
    totalAmount: 890.00,
    status: 'Completed',
    itemCount: 1,
  },
  {
    id: '5',
    invoiceNumber: 'INV-005',
    customerName: 'Diagnostic Lab',
    date: '2024-01-13',
    totalAmount: 2340.00,
    status: 'Completed',
    itemCount: 4,
  },
]

export default function SalesPage() {
  const router = useRouter()
  const [sales, setSales] = useState<Sale[]>(mockSales)
  const [searchTerm, setSearchTerm] = useState('')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  const filteredSales = sales.filter(
    (sale) =>
      sale.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sale.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800 border-green-300'
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'Cancelled':
        return 'bg-red-100 text-red-800 border-red-300'
      default:
        return ''
    }
  }

  const totalRevenue = sales.reduce((sum, sale) => sum + sale.totalAmount, 0)
  const totalSales = sales.length

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-foreground">Sales Management</h1>
        <Button
          onClick={() => setIsCreateModalOpen(true)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Plus size={18} className="mr-2" />
          Create Sale
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total Sales</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">{totalSales}</p>
            <p className="text-xs text-muted-foreground mt-1">in selected period</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">${totalRevenue.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground mt-1">across all sales</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Avg Order Value</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">
              ${(totalRevenue / totalSales || 0).toFixed(2)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">per transaction</p>
          </CardContent>
        </Card>
      </div>

      {/* Sales History */}
      <Card className="border-border">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Sales History</CardTitle>
            <div className="relative w-72">
              <Input
                placeholder="Search by invoice or customer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border-border"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-border">
                <TableHead>Invoice</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Items</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSales.length > 0 ? (
                filteredSales.map((sale) => (
                  <TableRow key={sale.id} className="border-b border-border hover:bg-muted/50">
                    <TableCell className="font-medium text-primary">{sale.invoiceNumber}</TableCell>
                    <TableCell className="text-foreground">{sale.customerName}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{sale.date}</TableCell>
                    <TableCell className="text-muted-foreground">{sale.itemCount} items</TableCell>
                    <TableCell className="text-right font-semibold">
                      ${sale.totalAmount.toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getStatusColor(sale.status)}
                      >
                        {sale.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => router.push(`/dashboard/sales/${sale.id}`)}
                          className="h-8 w-8 text-primary hover:bg-primary/10"
                        >
                          <Eye size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:bg-muted"
                        >
                          <FileText size={16} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    No sales found matching your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <CreateSaleModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  )
}
