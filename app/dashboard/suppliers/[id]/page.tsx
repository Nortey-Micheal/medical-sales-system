'use client'

import { useParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Mail, Phone, MapPin } from 'lucide-react'

interface Supplier {
  id: string
  companyName: string
  contactPerson: string
  phone: string
  email: string
  address: string
  productsSupplied: number
}

interface SuppliedProduct {
  productId: string
  productName: string
  category: string
  unitPrice: number
  lastOrderDate: string
}

const mockSuppliersDetail: Record<string, { supplier: Supplier; products: SuppliedProduct[] }> = {
  '1': {
    supplier: {
      id: '1',
      companyName: 'MediSupply Corp',
      contactPerson: 'John Smith',
      phone: '(555) 111-2222',
      email: 'contact@medisupply.com',
      address: 'New York, NY',
      productsSupplied: 15,
    },
    products: [
      { productId: '1', productName: 'Digital Blood Pressure Monitor', category: 'Diagnostic', unitPrice: 89.99, lastOrderDate: '2024-01-10' },
      { productId: '2', productName: 'Surgical Gloves (Size L)', category: 'Consumables', unitPrice: 12.50, lastOrderDate: '2024-01-12' },
      { productId: '3', productName: 'Professional Stethoscope', category: 'Diagnostic', unitPrice: 125.00, lastOrderDate: '2024-01-08' },
    ],
  },
}

export default function SupplierDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const data = mockSuppliersDetail[id]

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
            <p className="text-muted-foreground">Supplier not found</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const { supplier, products } = data

  return (
    <div className="space-y-6">
      <Button
        variant="ghost"
        onClick={() => router.back()}
        className="text-primary hover:bg-primary/10"
      >
        <ArrowLeft size={18} className="mr-2" />
        Back to Suppliers
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Supplier Info */}
        <div className="lg:col-span-2">
          <Card className="border-border">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-3xl mb-4">{supplier.companyName}</CardTitle>
                  <p className="text-muted-foreground mb-4">Contact: {supplier.contactPerson}</p>
                </div>
              </div>
            </CardHeader>
            <Separator />
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-foreground">
                  <Mail size={18} className="text-primary" />
                  <a href={`mailto:${supplier.email}`} className="hover:text-primary">
                    {supplier.email}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-foreground">
                  <Phone size={18} className="text-primary" />
                  <a href={`tel:${supplier.phone}`} className="hover:text-primary">
                    {supplier.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-foreground">
                  <MapPin size={18} className="text-primary" />
                  {supplier.address}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Supplied Products */}
          <Card className="border-border mt-4">
            <CardHeader>
              <CardTitle>Supplied Products ({products.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-b border-border">
                    <TableHead>Product Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-right">Unit Price</TableHead>
                    <TableHead>Last Order</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((product) => (
                    <TableRow key={product.productId} className="border-b border-border hover:bg-muted/50">
                      <TableCell className="font-medium text-foreground">{product.productName}</TableCell>
                      <TableCell className="text-muted-foreground">{product.category}</TableCell>
                      <TableCell className="text-right font-semibold">
                        ${product.unitPrice.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">{product.lastOrderDate}</TableCell>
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
              <CardTitle className="text-sm text-muted-foreground">Supplier Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Status</p>
                <Badge className="bg-green-100 text-green-800 border-green-300">
                  Active
                </Badge>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground mb-1">Supplied Products</p>
                <p className="text-3xl font-bold text-primary">{products.length}</p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground mb-1">Partnership Since</p>
                <p className="text-foreground font-medium">2022-06-01</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                Place Order
              </Button>
              <Button variant="outline" className="w-full border-border bg-transparent">
                Edit Supplier
              </Button>
              <Button variant="outline" className="w-full border-border text-destructive hover:bg-destructive/10 bg-transparent">
                Remove Supplier
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle>Performance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="text-muted-foreground">Average Lead Time</p>
                <p className="font-semibold text-foreground">3-5 days</p>
              </div>
              <div>
                <p className="text-muted-foreground">On-Time Delivery Rate</p>
                <p className="font-semibold text-green-600">98%</p>
              </div>
              <div>
                <p className="text-muted-foreground">Quality Rating</p>
                <p className="font-semibold text-foreground">4.8/5</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
