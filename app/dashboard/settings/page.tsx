'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Save, AlertCircle } from 'lucide-react'

interface Settings {
  shopName: string
  shopEmail: string
  shopPhone: string
  shopAddress: string
  currency: string
  lowStockThreshold: string
  taxRate: string
  allowNotifications: boolean
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>({
    shopName: 'MediFlow Medical Equipment',
    shopEmail: 'info@mediflow.com',
    shopPhone: '(555) 123-4567',
    shopAddress: '123 Medical Plaza, New York, NY 10001',
    currency: 'USD',
    lowStockThreshold: '10',
    taxRate: '7.8',
    allowNotifications: true,
  })

  const [isSaved, setIsSaved] = useState(false)
  const [userRole] = useState(() => localStorage.getItem('userRole') || 'sales')

  const handleSave = () => {
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 3000)
  }

  const isAdmin = userRole === 'admin'

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Settings</h1>

      {isSaved && (
        <Alert className="border-green-200 bg-green-50">
          <AlertCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">
            Settings saved successfully!
          </AlertDescription>
        </Alert>
      )}

      {/* Shop Information */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Shop Information</CardTitle>
          <CardDescription>Manage your business information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="shopName" className="text-foreground">
              Shop Name
            </Label>
            <Input
              id="shopName"
              value={settings.shopName}
              onChange={(e) => setSettings({ ...settings, shopName: e.target.value })}
              className="border-border"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="shopEmail" className="text-foreground">
                Email
              </Label>
              <Input
                id="shopEmail"
                type="email"
                value={settings.shopEmail}
                onChange={(e) => setSettings({ ...settings, shopEmail: e.target.value })}
                className="border-border"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="shopPhone" className="text-foreground">
                Phone
              </Label>
              <Input
                id="shopPhone"
                value={settings.shopPhone}
                onChange={(e) => setSettings({ ...settings, shopPhone: e.target.value })}
                className="border-border"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="shopAddress" className="text-foreground">
              Address
            </Label>
            <Input
              id="shopAddress"
              value={settings.shopAddress}
              onChange={(e) => setSettings({ ...settings, shopAddress: e.target.value })}
              className="border-border"
            />
          </div>
        </CardContent>
      </Card>

      {/* Business Settings */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Business Settings</CardTitle>
          <CardDescription>Configure business-related options</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="currency" className="text-foreground">
                Currency
              </Label>
              <Select value={settings.currency} onValueChange={(value) => setSettings({ ...settings, currency: value })}>
                <SelectTrigger className="border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">US Dollar (USD)</SelectItem>
                  <SelectItem value="EUR">Euro (EUR)</SelectItem>
                  <SelectItem value="GBP">British Pound (GBP)</SelectItem>
                  <SelectItem value="CAD">Canadian Dollar (CAD)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="taxRate" className="text-foreground">
                Tax Rate (%)
              </Label>
              <Input
                id="taxRate"
                type="number"
                step="0.1"
                value={settings.taxRate}
                onChange={(e) => setSettings({ ...settings, taxRate: e.target.value })}
                className="border-border"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="lowStockThreshold" className="text-foreground">
              Low Stock Threshold (units)
            </Label>
            <Input
              id="lowStockThreshold"
              type="number"
              value={settings.lowStockThreshold}
              onChange={(e) => setSettings({ ...settings, lowStockThreshold: e.target.value })}
              className="border-border"
            />
            <p className="text-xs text-muted-foreground">
              Products with stock below this number will be marked as low stock
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Notification Settings</CardTitle>
          <CardDescription>Manage notification preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div className="flex-1">
              <Label htmlFor="notifications" className="text-foreground font-medium">
                Enable Notifications
              </Label>
              <p className="text-sm text-muted-foreground mt-1">
                Receive alerts for low stock, new orders, and system updates
              </p>
            </div>
            <Switch
              id="notifications"
              checked={settings.allowNotifications}
              onCheckedChange={(checked) => setSettings({ ...settings, allowNotifications: checked })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Admin Only Settings */}
      {isAdmin && (
        <>
          <Separator />
          <Card className="border-border">
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>Manage system users and permissions (Admin Only)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 p-4 bg-muted rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium text-foreground">Current Admin Account</p>
                    <p className="text-sm text-muted-foreground">admin@hospital.com</p>
                  </div>
                  <Button variant="outline" className="border-border bg-transparent">
                    Edit
                  </Button>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium text-foreground">Sales Staff Account</p>
                    <p className="text-sm text-muted-foreground">sales@hospital.com</p>
                  </div>
                  <Button variant="outline" className="border-border bg-transparent">
                    Edit
                  </Button>
                </div>
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                Add New User
              </Button>
            </CardContent>
          </Card>
        </>
      )}

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Save size={18} className="mr-2" />
          Save Settings
        </Button>
      </div>
    </div>
  )
}
