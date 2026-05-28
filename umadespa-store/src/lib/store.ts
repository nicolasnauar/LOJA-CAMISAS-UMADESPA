import { create } from "zustand";
import type { CustomerData, OrderItem, Size } from "@/types";

interface CartState {
  items: OrderItem[];
  customer: CustomerData;
  addItem: (size: Size, quantity: number) => void;
  removeItem: (size: Size) => void;
  updateQuantity: (size: Size, quantity: number) => void;
  setCustomer: (data: Partial<CustomerData>) => void;
  clearCart: () => void;
  totalAmount: () => number;
  totalItems: () => number;
}

const UNIT_PRICE = 39.9;

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  customer: { name: "", phone: "", email: "", campo: "", supervisao: "", cargo: "" },

  addItem: (size, quantity) => {
    const existing = get().items.find((i) => i.size === size);
    if (existing) {
      set((s) => ({
        items: s.items.map((i) =>
          i.size === size
            ? { ...i, quantity: i.quantity + quantity, total: (i.quantity + quantity) * UNIT_PRICE }
            : i
        ),
      }));
    } else {
      set((s) => ({
        items: [...s.items, { size, quantity, unitPrice: UNIT_PRICE, total: quantity * UNIT_PRICE }],
      }));
    }
  },

  removeItem: (size) =>
    set((s) => ({ items: s.items.filter((i) => i.size !== size) })),

  updateQuantity: (size, quantity) =>
    set((s) => ({
      items: s.items.map((i) =>
        i.size === size ? { ...i, quantity, total: quantity * UNIT_PRICE } : i
      ),
    })),

  setCustomer: (data) =>
    set((s) => ({ customer: { ...s.customer, ...data } })),

  clearCart: () =>
    set({ items: [], customer: { name: "", phone: "", email: "", campo: "", supervisao: "", cargo: "" } }),

  totalAmount: () => get().items.reduce((acc, i) => acc + i.total, 0),
  totalItems: () => get().items.reduce((acc, i) => acc + i.quantity, 0),
}));
