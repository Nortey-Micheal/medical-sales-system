'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Plus, Search, Edit2, Eye } from 'lucide-react'
import AddSupplierModal from '@/components/suppliers/AddSupplierModal'
import { useRouter } from 'next/navigation'

interface Supplier {
  id: string
  companyName: string
  contactPerson: string
  phone: string
  email: string
  address: string
  productsSupplied: number
}

const initialSuppliers: Supplier[] = [
  { id: '1', companyName: 'MediSupply Corp', contactPerson: 'John Smith', phone: '(555) 111-2222', email: 'contact@medisupply.com', address: 'New York, NY', productsSupplied: 15 },
  { id: '2', companyName: 'HealthCare Solutions', contactPerson: 'Jane Doe', phone: '(555) 222-3333', email: 'sales@hcsolutions.com', address: 'Los Angeles, CA', productsSupplied: 12 },
  { id: '3', companyName: 'Global Medical Equipment', contactPerson: 'Robert Brown', phone: '(555) 333-4444', email: 'info@globalmed.com', address: 'Chicago, IL', productsSupplied: 28 },
  { id: '4', companyName: 'Diagnostic Instruments Ltd', contactPerson: 'Sarah Wilson', phone: '(555) 444-5555', email: 'support@diaginst.com', address: 'Houston, TX', productsSupplied: 8 },
]

export default function SuppliersPage() {
  const router = useRouter()
  const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers)
  const [searchTerm, setSearchTerm] = useState('')
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  const filteredSuppliers = suppliers.filter(
    (supplier) =>
      supplier.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.contactPerson.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddSupplier = (newSupplier: Omit<Supplier, 'id' | 'productsSupplied'>) => {
    const id = (Math.max(...suppliers.map(s => parseInt(s.id)), 0) + 1).toString()
    setSuppliers([...suppliers, { ...newSupplier, id, productsSupplied: 0 }])
    setIsAddModalOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-foreground">Suppliers</h1>
        <Button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Plus size={18} className="mr-2" />
          Add Supplier
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total Suppliers</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">{suppliers.length}</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Active Partnerships</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{suppliers.length}</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total Products</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">
              {suppliers.reduce((sum, s) => sum + s.productsSupplied, 0)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Suppliers List */}
      <Card className="border-border">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Supplier Directory</CardTitle>
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input
                placeholder="Search by company, contact, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-border"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-border">
                <TableHead>Company Name</TableHead>
                <TableHead>Contact Person</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Address</TableHead>
                <TableHead className="text-right">Products</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSuppliers.length > 0 ? (
                filteredSuppliers.map((supplier) => (
                  <TableRow key={supplier.id} className="border-b border-border hover:bg-muted/50">
                    <TableCell className="font-medium text-foreground">{supplier.companyName}</TableCell>
                    <TableCell className="text-foreground">{supplier.contactPerson}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{supplier.email}</TableCell>
                    <TableCell className="text-muted-foreground">{supplier.phone}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{supplier.address}</TableCell>
                    <TableCell className="text-right font-semibold">{supplier.productsSupplied}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => router.push(`/dashboard/suppliers/${supplier.id}`)}
                          className="h-8 w-8 text-primary hover:bg-primary/10"
                        >
                          <Eye size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:bg-muted"
                        >
                          <Edit2 size={16} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    No suppliers found matching your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AddSupplierModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddSupplier}
      />
    </div>
  )
}
