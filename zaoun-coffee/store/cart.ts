import { create } from "zustand"
import type { MenuItem, OrderItem } from "@/types"

interface CartStore {
  items: OrderItem[]
  tableId: string | null
  addItem: (item: MenuItem) => void
  removeItem: (menuItemId: string) => void
  updateQuantity: (menuItemId: string, quantity: number) => void
  clearCart: () => void
  setTableId: (tableId: string) => void
  total: () => number
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  tableId: null,

  addItem: (item) => {
    const existing = get().items.find((i) => i.menuItemId === item.id)
    if (existing) {
      set((state) => ({
        items: state.items.map((i) =>
          i.menuItemId === item.id ? { ...i, quantity: i.quantity + 1 } : i
        ),
      }))
    } else {
      set((state) => ({
        items: [
          ...state.items,
          { menuItemId: item.id, menuItem: item, quantity: 1, unitPrice: item.price },
        ],
      }))
    }
  },

  removeItem: (menuItemId) => {
    set((state) => ({
      items: state.items.filter((i) => i.menuItemId !== menuItemId),
    }))
  },

  updateQuantity: (menuItemId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(menuItemId)
      return
    }
    set((state) => ({
      items: state.items.map((i) =>
        i.menuItemId === menuItemId ? { ...i, quantity } : i
      ),
    }))
  },

  clearCart: () => set({ items: [] }),

  setTableId: (tableId) => set({ tableId }),

  total: () => get().items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
}))
