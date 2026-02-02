'use client'

import { useParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ArrowLeft } from 'lucide-react'

interface Customer {
  id: string
  name: string
  type: 'Hospital' | 'Clinic' | 'Pharmacy' | 'Individual'
  email: string
  phone: string
  city: string
  totalPurchases: number
  totalSpent: number
}

interface PurchaseHistory {
  date: string
  invoiceNumber: string
  amount: number
  itemCount: number
}

const mockCustomersDetail: Record<string, { customer: Customer; purchases: PurchaseHistory[] }> = {
  '1': {
    customer: {
      id: '1',
      name: 'City Hospital',
      type: 'Hospital',
      email: 'contact@cityhospital.com',
      phone: '(555) 123-4567',
      city: 'New York',
      totalPurchases: 15,
      totalSpent: 45600.00,
    },
    purchases: [
      { date: '2024-01-15', invoiceNumber: 'INV-001', amount: 3450.00, itemCount: 3 },
      { date: '2024-01-10', invoiceNumber: 'INV-005', amount: 5200.00, itemCount: 4 },
      { date: '2024-01-05', invoiceNumber: 'INV-009', amount: 4800.00, itemCount: 5 },
    ],
  },
}

export default function CustomerDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const data = mockCustomersDetail[id]

  if (!data) {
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
            <p className="text-muted-foreground">Customer not found</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const { customer, purchases } = data

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Hospital':
        return 'bg-blue-100 text-blue-800 border-blue-300'
      case 'Clinic':
        return 'bg-green-100 text-green-800 border-green-300'
      case 'Pharmacy':
        return 'bg-purple-100 text-purple-800 border-purple-300'
      case 'Individual':
        return 'bg-gray-100 text-gray-800 border-gray-300'
      default:
        return ''
    }
  }

  return (
    <div className="space-y-6">
      <Button
        variant="ghost"
        onClick={() => router.back()}
        className="text-primary hover:bg-primary/10"
      >
        <ArrowLeft size={18} className="mr-2" />
        Back to Customers
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Customer Info */}
        <div className="lg:col-span-2">
          <Card className="border-border">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-3xl mb-2">{customer.name}</CardTitle>
                  <Badge variant="outline" className={getTypeColor(customer.type)}>
                    {customer.type}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <Separator />
            <CardContent className="pt-6 space-y-4">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <p className="text-foreground font-medium">{customer.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Phone</p>
                  <p className="text-foreground font-medium">{customer.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">City</p>
                  <p className="text-foreground font-medium">{customer.city}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Member Since</p>
                  <p className="text-foreground font-medium">2023-03-15</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Purchase History */}
          <Card className="border-border mt-4">
            <CardHeader>
              <CardTitle>Purchase History</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-b border-border">
                    <TableHead>Date</TableHead>
                    <TableHead>Invoice</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {purchases.map((purchase) => (
                    <TableRow key={purchase.invoiceNumber} className="border-b border-border hover:bg-muted/50">
                      <TableCell className="text-muted-foreground">{purchase.date}</TableCell>
                      <TableCell className="font-medium text-primary">{purchase.invoiceNumber}</TableCell>
                      <TableCell className="text-muted-foreground">{purchase.itemCount}</TableCell>
                      <TableCell className="text-right font-semibold">
                        ${purchase.amount.toFixed(2)}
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
              <CardTitle className="text-sm text-muted-foreground">Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Purchases</p>
                <p className="text-3xl font-bold text-foreground">{customer.totalPurchases}</p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Spent</p>
                <p className="text-3xl font-bold text-primary">${customer.totalSpent.toLocaleString()}</p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground mb-1">Average Order Value</p>
                <p className="text-2xl font-bold text-foreground">
                  ${(customer.totalSpent / customer.totalPurchases).toFixed(2)}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                Create Sale
              </Button>
              <Button variant="outline" className="w-full border-border bg-transparent">
                Edit Customer
              </Button>
              <Button variant="outline" className="w-full border-border text-destructive hover:bg-destructive/10 bg-transparent">
                Delete Customer
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
