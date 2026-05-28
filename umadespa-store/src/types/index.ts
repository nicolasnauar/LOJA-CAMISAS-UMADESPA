export type Size = "PP" | "P" | "M" | "G" | "GG" | "XGG";
export type PaymentMethod = "pix" | "credit_card" | "debit_card";
export type PaymentStatus = "approved" | "pending" | "rejected" | "in_process";

export interface OrderItem {
  size: Size;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface CustomerData {
  name: string;
  phone: string;
  email: string;
  campo: string;
  supervisao: string;
  cargo: string;
}

export interface Order {
  id?: string;
  customer: CustomerData;
  items: OrderItem[];
  totalAmount: number;
  paymentMethod?: PaymentMethod;
  paymentStatus?: PaymentStatus;
  mercadoPagoId?: string;
  createdAt?: string;
}

export interface CreatePreferenceResponse {
  preferenceId: string;
  initPoint: string;
}

export interface PaymentNotification {
  id: string;
  type: string;
  data: { id: string };
}
