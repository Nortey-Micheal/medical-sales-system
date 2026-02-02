'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Plus, Search, Edit2, Trash2 } from 'lucide-react'
import AddProductModal from '@/components/inventory/AddProductModal'
import EditProductModal from '@/components/inventory/EditProductModal'
import DeleteConfirmation from '@/components/DeleteConfirmation'

interface Product {
  id: string
  name: string
  category: string
  brand: string
  quantity: number
  unitPrice: number
  status: 'In stock' | 'Low stock' | 'Out of stock'
}

const initialProducts: Product[] = [
  { id: '1', name: 'Digital Blood Pressure Monitor', category: 'Diagnostic', brand: 'OmniCare', quantity: 45, unitPrice: 89.99, status: 'In stock' },
  { id: '2', name: 'Surgical Gloves (Size L)', category: 'Consumables', brand: 'SafeHands', quantity: 50, unitPrice: 12.50, status: 'Low stock' },
  { id: '3', name: 'Professional Stethoscope', category: 'Diagnostic', brand: 'PulseAudio', quantity: 3, unitPrice: 125.00, status: 'Low stock' },
  { id: '4', name: 'Thermometer Infrared', category: 'Diagnostic', brand: 'TempCheck', quantity: 0, unitPrice: 34.99, status: 'Out of stock' },
  { id: '5', name: 'Surgical Mask N95', category: 'Consumables', brand: 'ProtectPlus', quantity: 1200, unitPrice: 2.50, status: 'In stock' },
  { id: '6', name: 'Oxygen Concentrator', category: 'Equipment', brand: 'AirFlow', quantity: 12, unitPrice: 899.99, status: 'In stock' },
  { id: '7', name: 'Alcohol Disinfectant 1L', category: 'Consumables', brand: 'CleanCare', quantity: 8, unitPrice: 18.75, status: 'Low stock' },
  { id: '8', name: 'Glucometer with Strips', category: 'Diagnostic', brand: 'SugarCheck', quantity: 22, unitPrice: 45.00, status: 'In stock' },
]

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [deleteConfirmation, setDeleteConfirmation] = useState<{ id: string; name: string } | null>(null)

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter
    const matchesStatus = statusFilter === 'all' || product.status === statusFilter
    return matchesSearch && matchesCategory && matchesStatus
  })

  const handleAddProduct = (newProduct: Omit<Product, 'id'>) => {
    const id = (Math.max(...products.map(p => parseInt(p.id)), 0) + 1).toString()
    setProducts([...products, { ...newProduct, id }])
    setIsAddModalOpen(false)
  }

  const handleEditProduct = (updatedProduct: Product) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p))
    setEditingProduct(null)
  }

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id))
    setDeleteConfirmation(null)
  }

  const categories = ['Diagnostic', 'Surgical', 'Consumables', 'Equipment']
  const statuses = ['In stock', 'Low stock', 'Out of stock']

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
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-foreground">Inventory Management</h1>
        <Button onClick={() => setIsAddModalOpen(true)} className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus size={18} className="mr-2" />
          Add Product
        </Button>
      </div>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Search & Filter</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input
                placeholder="Search by name or brand..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-border"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="border-border">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="border-border">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                {statuses.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="text-sm text-muted-foreground flex items-center">
              {filteredProducts.length} of {products.length} products
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-border">
                <TableHead>Product Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Brand</TableHead>
                <TableHead className="text-right">Quantity</TableHead>
                <TableHead className="text-right">Unit Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <TableRow key={product.id} className="border-b border-border hover:bg-muted/50">
                    <TableCell className="font-medium text-foreground">
                      {product.name}
                    </TableCell>
                    <TableCell className="text-muted-foreground">{product.category}</TableCell>
                    <TableCell className="text-muted-foreground">{product.brand}</TableCell>
                    <TableCell className="text-right font-semibold">{product.quantity}</TableCell>
                    <TableCell className="text-right font-semibold">
                      ${product.unitPrice.toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getStatusColor(product.status)}
                      >
                        {product.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setEditingProduct(product)}
                          className="h-8 w-8 text-primary hover:bg-primary/10"
                        >
                          <Edit2 size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeleteConfirmation({ id: product.id, name: product.name })}
                          className="h-8 w-8 text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    No products found. Try adjusting your filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddProduct}
      />

      {editingProduct && (
        <EditProductModal
          isOpen={!!editingProduct}
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={handleEditProduct}
        />
      )}

      {deleteConfirmation && (
        <DeleteConfirmation
          isOpen={!!deleteConfirmation}
          title="Delete Product"
          message={`Are you sure you want to delete "${deleteConfirmation.name}"?`}
          onConfirm={() => handleDeleteProduct(deleteConfirmation.id)}
          onCancel={() => setDeleteConfirmation(null)}
        />
      )}
    </div>
  )
}
