import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type OrderStatus = 'Procesando' | 'Enviado' | 'Entregado' | 'Cancelado';

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
  name: string;
  brand: string;
  category: string;
  slug: string;
}

export interface Order {
  id: string;
  userId: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
}

interface OrdersStore {
  orders: Order[];
  addOrder: (order: Order) => void;
  getUserOrders: (userId: string) => Order[];
}

export const useOrdersStore = create<OrdersStore>()(
  persist(
    (set, get) => ({
      orders: [],
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
      getUserOrders: (userId) => get().orders.filter((order) => order.userId === userId),
    }),
    { name: 'palacios-tech-orders' }
  )
);
