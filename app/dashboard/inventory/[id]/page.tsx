'use client'

import { useParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ArrowLeft, Edit2 } from 'lucide-react'

interface Product {
  id: string
  name: string
  category: string
  brand: string
  quantity: number
  unitPrice: number
  status: 'In stock' | 'Low stock' | 'Out of stock'
}

const mockProducts: Record<string, Product> = {
  '1': {
    id: '1',
    name: 'Digital Blood Pressure Monitor',
    category: 'Diagnostic',
    brand: 'OmniCare',
    quantity: 45,
    unitPrice: 89.99,
    status: 'In stock',
  },
  '2': {
    id: '2',
    name: 'Surgical Gloves (Size L)',
    category: 'Consumables',
    brand: 'SafeHands',
    quantity: 50,
    unitPrice: 12.50,
    status: 'Low stock',
  },
}

export default function ProductDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const product = mockProducts[id]

  if (!product) {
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
            <p className="text-muted-foreground">Product not found</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In stock':
        return 'bg-green-100 text-green-800 border-green-300'
      case 'Low stock':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'Out of stock':
        return 'bg-red-100 text-red-800 border-red-300'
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
        Back to Inventory
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Product Image Placeholder */}
        <div className="lg:col-span-1">
          <Card className="border-border h-full">
            <CardContent className="p-6">
              <div className="w-full aspect-square bg-muted rounded-lg flex items-center justify-center">
                <span className="text-muted-foreground">Product Image</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Product Details */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="border-border">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-3xl mb-2">{product.name}</CardTitle>
                  <p className="text-muted-foreground text-lg">{product.brand}</p>
                </div>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Edit2 size={18} className="mr-2" />
                  Edit
                </Button>
              </div>
            </CardHeader>
            <Separator />
            <CardContent className="pt-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Category</p>
                  <p className="text-lg font-semibold text-foreground">{product.category}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Status</p>
                  <Badge
                    variant="outline"
                    className={getStatusColor(product.status)}
                  >
                    {product.status}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle>Stock Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Quantity in Stock</p>
                  <p className="text-3xl font-bold text-primary">{product.quantity}</p>
                  <p className="text-xs text-muted-foreground mt-1">units available</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Reorder Level</p>
                  <p className="text-3xl font-bold text-foreground">10</p>
                  <p className="text-xs text-muted-foreground mt-1">units minimum</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle>Pricing Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <p className="text-foreground">Unit Price</p>
                  <p className="text-2xl font-bold text-primary">
                    ${product.unitPrice.toFixed(2)}
                  </p>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <p className="text-foreground">Total Value</p>
                  <p className="text-2xl font-bold text-foreground">
                    ${(product.unitPrice * product.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle>Supplier Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Company</p>
                  <p className="text-foreground">MediSupply Corp</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Contact Person</p>
                  <p className="text-foreground">John Smith</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="text-foreground">(555) 123-4567</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="text-foreground">contact@medisupply.com</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
