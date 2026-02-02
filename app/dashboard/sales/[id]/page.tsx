'use client'

import { useParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ArrowLeft, Download } from 'lucide-react'

interface SaleDetail {
  invoiceNumber: string
  customerName: string
  customerEmail: string
  customerPhone: string
  date: string
  status: 'Completed' | 'Pending' | 'Cancelled'
  items: Array<{
    productName: string
    quantity: number
    unitPrice: number
  }>
  subtotal: number
  tax: number
  total: number
}

const mockSalesDetail: Record<string, SaleDetail> = {
  '1': {
    invoiceNumber: 'INV-001',
    customerName: 'City Hospital',
    customerEmail: 'contact@cityhospital.com',
    customerPhone: '(555) 123-4567',
    date: '2024-01-15',
    status: 'Completed',
    items: [
      { productName: 'Digital Blood Pressure Monitor', quantity: 5, unitPrice: 89.99 },
      { productName: 'Surgical Gloves (Size L)', quantity: 20, unitPrice: 12.50 },
      { productName: 'Professional Stethoscope', quantity: 2, unitPrice: 125.00 },
    ],
    subtotal: 3200.00,
    tax: 250.00,
    total: 3450.00,
  },
}

export default function SaleDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const sale = mockSalesDetail[id]

  if (!sale) {
    return (
      <div className="space-y-6">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="text-primary hover:bg-primary/10"
        >
          <ArrowLeft size={18} className="mr-2" />
          Back
        </Button>
        <Card className="border-border">
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground">Sale not found</p>
          </CardContent>
        </Card>
      </div>
    )
  }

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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="text-primary hover:bg-primary/10"
        >
          <ArrowLeft size={18} className="mr-2" />
          Back to Sales
        </Button>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Download size={18} className="mr-2" />
          Download Invoice
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sale Header */}
        <div className="lg:col-span-2">
          <Card className="border-border">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl mb-2">{sale.invoiceNumber}</CardTitle>
                  <p className="text-muted-foreground">{sale.date}</p>
                </div>
                <Badge
                  variant="outline"
                  className={getStatusColor(sale.status)}
                >
                  {sale.status}
                </Badge>
              </div>
            </CardHeader>
          </Card>

          {/* Customer Info */}
          <Card className="border-border mt-4">
            <CardHeader>
              <CardTitle>Customer Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Customer Name</p>
                  <p className="text-lg font-semibold text-foreground">{sale.customerName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <p className="text-foreground">{sale.customerEmail}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Phone</p>
                <p className="text-foreground">{sale.customerPhone}</p>
              </div>
            </CardContent>
          </Card>

          {/* Items */}
          <Card className="border-border mt-4">
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-b border-border">
                    <TableHead>Product</TableHead>
                    <TableHead className="text-right">Qty</TableHead>
                    <TableHead className="text-right">Unit Price</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sale.items.map((item, idx) => (
                    <TableRow key={idx} className="border-b border-border">
                      <TableCell className="font-medium">{item.productName}</TableCell>
                      <TableCell className="text-right">{item.quantity}</TableCell>
                      <TableCell className="text-right">${item.unitPrice.toFixed(2)}</TableCell>
                      <TableCell className="text-right font-semibold">
                        ${(item.quantity * item.unitPrice).toFixed(2)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Summary Panel */}
        <div className="space-y-4">
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-muted-foreground">Subtotal</p>
                <p className="font-semibold">${sale.subtotal.toFixed(2)}</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-muted-foreground">Tax (7.8%)</p>
                <p className="font-semibold">${sale.tax.toFixed(2)}</p>
              </div>
              <Separator />
              <div className="flex justify-between items-center">
                <p className="text-lg font-semibold text-foreground">Total</p>
                <p className="text-2xl font-bold text-primary">${sale.total.toFixed(2)}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle>Payment Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Payment Method</p>
                <p className="font-semibold text-foreground">Bank Transfer</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Payment Status</p>
                <Badge className="bg-green-100 text-green-800 border-green-300">
                  Received
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Payment Date</p>
                <p className="text-foreground">2024-01-15</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
