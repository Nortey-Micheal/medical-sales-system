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
import { Plus, Search, Edit2, Eye } from 'lucide-react'
import AddCustomerModal from '@/components/customers/AddCustomerModal'
import { useRouter } from 'next/navigation'

interface Customer {
  id: string
  name: string
  type: 'Hospital' | 'Clinic' | 'Pharmacy' | 'Individual'
  phone: string
  email: string
  city: string
  totalPurchases: number
}

const initialCustomers: Customer[] = [
  { id: '1', name: 'City Hospital', type: 'Hospital', phone: '(555) 123-4567', email: 'contact@cityhospital.com', city: 'New York', totalPurchases: 15 },
  { id: '2', name: 'Medical Clinic', type: 'Clinic', phone: '(555) 234-5678', email: 'info@medicalclinic.com', city: 'Los Angeles', totalPurchases: 8 },
  { id: '3', name: 'Health Center', type: 'Clinic', phone: '(555) 345-6789', email: 'contact@healthcenter.com', city: 'Chicago', totalPurchases: 12 },
  { id: '4', name: 'Pharmacy Plus', type: 'Pharmacy', phone: '(555) 456-7890', email: 'sales@pharmacyplus.com', city: 'Houston', totalPurchases: 6 },
  { id: '5', name: 'Diagnostic Lab', type: 'Clinic', phone: '(555) 567-8901', email: 'support@diaglab.com', city: 'Phoenix', totalPurchases: 10 },
]

export default function CustomersPage() {
  const router = useRouter()
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers)
  const [searchTerm, setSearchTerm] = useState('')
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm)
  )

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

  const handleAddCustomer = (newCustomer: Omit<Customer, 'id' | 'totalPurchases'>) => {
    const id = (Math.max(...customers.map(c => parseInt(c.id)), 0) + 1).toString()
    setCustomers([...customers, { ...newCustomer, id, totalPurchases: 0 }])
    setIsAddModalOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-foreground">Customers</h1>
        <Button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Plus size={18} className="mr-2" />
          Add Customer
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">{customers.length}</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Hospitals</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">
              {customers.filter((c) => c.type === 'Hospital').length}
            </p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total Purchases</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">
              {customers.reduce((sum, c) => sum + c.totalPurchases, 0)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Customers List */}
      <Card className="border-border">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Customers Directory</CardTitle>
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input
                placeholder="Search by name, email, or phone..."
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
                <TableHead>Customer Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>City</TableHead>
                <TableHead className="text-right">Purchases</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer) => (
                  <TableRow key={customer.id} className="border-b border-border hover:bg-muted/50">
                    <TableCell className="font-medium text-foreground">{customer.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getTypeColor(customer.type)}>
                        {customer.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">{customer.email}</TableCell>
                    <TableCell className="text-muted-foreground">{customer.phone}</TableCell>
                    <TableCell className="text-muted-foreground">{customer.city}</TableCell>
                    <TableCell className="text-right font-semibold">{customer.totalPurchases}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => router.push(`/dashboard/customers/${customer.id}`)}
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
                    No customers found matching your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AddCustomerModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddCustomer}
      />
    </div>
  )
}
