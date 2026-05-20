export type Role = "ADMIN" | "CASHIER" | "STOCK"
export type OrderStatus = "PENDING" | "PREPARING" | "READY" | "COMPLETED" | "CANCELLED"
export type PaymentMethod = "CASH" | "ZAP_CASH" | "KI_CARD"
export type PaymentStatus = "PENDING" | "PAID" | "FAILED"

export interface User {
  id: string
  name: string
  username: string
  role: Role
}

export interface Category {
  id: string
  name: string
  image?: string
  isActive: boolean
  sortOrder: number
  items?: MenuItem[]
}

export interface MenuItem {
  id: string
  name: string
  description?: string
  price: number
  image?: string
  isActive: boolean
  categoryId: string
  category?: Category
}

export interface Table {
  id: string
  number: number
  qrCode?: string
  isActive: boolean
}

export interface OrderItem {
  id?: string
  menuItemId: string
  menuItem?: MenuItem
  quantity: number
  unitPrice: number
  notes?: string
}

export interface Order {
  id: string
  tableId?: string
  table?: Table
  status: OrderStatus
  totalAmount: number
  paymentMethod?: PaymentMethod
  paymentStatus: PaymentStatus
  items: OrderItem[]
  createdAt: string
}

export interface StockItem {
  id: string
  menuItemId: string
  menuItem?: MenuItem
  quantity: number
  unit: string
  minQuantity: number
  costPrice?: number
}

export interface DashboardStats {
  totalOrdersToday: number
  totalRevenueToday: number
  totalOrdersMonth: number
  totalRevenueMonth: number
  pendingOrders: number
  lowStockItems: number
}
