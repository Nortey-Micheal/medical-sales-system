'use client'

import React from "react"

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card, CardContent } from '@/components/ui/card'
import { Plus, X } from 'lucide-react'

interface CreateSaleModalProps {
  isOpen: boolean
  onClose: () => void
}

interface SaleItem {
  id: string
  productName: string
  quantity: number
  unitPrice: number
}

const mockProducts = [
  { id: '1', name: 'Digital Blood Pressure Monitor', price: 89.99 },
  { id: '2', name: 'Surgical Gloves (Size L)', price: 12.50 },
  { id: '3', name: 'Professional Stethoscope', price: 125.00 },
  { id: '4', name: 'Thermometer Infrared', price: 34.99 },
  { id: '5', name: 'Surgical Mask N95', price: 2.50 },
]

const mockCustomers = [
  'City Hospital',
  'Medical Clinic',
  'Health Center',
  'Pharmacy Plus',
  'Diagnostic Lab',
]

export default function CreateSaleModal({ isOpen, onClose }: CreateSaleModalProps) {
  const [selectedCustomer, setSelectedCustomer] = useState('')
  const [items, setItems] = useState<SaleItem[]>([])
  const [selectedProduct, setSelectedProduct] = useState('')
  const [quantity, setQuantity] = useState('')

  const handleAddItem = () => {
    if (!selectedProduct || !quantity) return

    const product = mockProducts.find((p) => p.id === selectedProduct)
    if (!product) return

    const newItem: SaleItem = {
      id: Date.now().toString(),
      productName: product.name,
      quantity: parseInt(quantity),
      unitPrice: product.price,
    }

    setItems([...items, newItem])
    setSelectedProduct('')
    setQuantity('')
  }

  const handleRemoveItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedCustomer || items.length === 0) return

    // Mock submit
    console.log('Sale created:', { customer: selectedCustomer, items })
    onClose()
    setSelectedCustomer('')
    setItems([])
  }

  const totalAmount = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[700px] border-border">
        <DialogHeader>
          <DialogTitle>Create New Sale</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Customer Selection */}
          <div className="space-y-2">
            <Label htmlFor="customer" className="text-foreground">
              Select Customer
            </Label>
            <Select value={selectedCustomer} onValueChange={setSelectedCustomer}>
              <SelectTrigger className="border-border">
                <SelectValue placeholder="Choose a customer" />
              </SelectTrigger>
              <SelectContent>
                {mockCustomers.map((customer) => (
                  <SelectItem key={customer} value={customer}>
                    {customer}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Add Items */}
          <div className="space-y-4">
            <Label className="text-foreground">Add Products</Label>
            <div className="grid grid-cols-12 gap-2">
              <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                <SelectTrigger className="col-span-7 border-border">
                  <SelectValue placeholder="Select product" />
                </SelectTrigger>
                <SelectContent>
                  {mockProducts.map((product) => (
                    <SelectItem key={product.id} value={product.id}>
                      {product.name} - ${product.price.toFixed(2)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                type="number"
                placeholder="Qty"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="col-span-3 border-border"
              />
              <Button
                type="button"
                onClick={handleAddItem}
                className="col-span-2 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Plus size={16} />
              </Button>
            </div>
          </div>

          {/* Items List */}
          {items.length > 0 && (
            <Card className="border-border">
              <CardContent className="p-4">
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-muted rounded">
                      <div>
                        <p className="font-medium text-foreground">{item.productName}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.quantity} × ${item.unitPrice.toFixed(2)}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <p className="font-semibold text-foreground">
                          ${(item.quantity * item.unitPrice).toFixed(2)}
                        </p>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveItem(item.id)}
                          className="h-8 w-8 text-destructive hover:bg-destructive/10"
                        >
                          <X size={16} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
                  <p className="text-lg font-semibold text-foreground">Total Amount:</p>
                  <p className="text-2xl font-bold text-primary">
                    ${totalAmount.toFixed(2)}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} className="border-border bg-transparent">
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!selectedCustomer || items.length === 0}
              className="bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
            >
              Create Sale
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
