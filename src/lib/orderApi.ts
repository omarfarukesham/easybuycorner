import { api } from "@/lib/api";

export type ShippingZone = "inside" | "outside";

export interface ShippingAddress {
  firstName: string;
  address: string;
  city: string;
  lastName?: string;
  state?: string;
  zip?: string;
}

export interface CreateOrderInput {
  items: { productId: string; quantity: number }[];
  shippingAddress: ShippingAddress;
  shippingZone: ShippingZone;
}

export interface CreateOrderResponse {
  orderId: string;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  total: number;
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  nameSnapshot: string;
  priceSnapshot: number;
  quantity: number;
}

export interface Order {
  orderId: string;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  shippingZone: ShippingZone;
  shippingFee: number;
  subtotal: number;
  total: number;
  paymentMethod: "cod";
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  createdAt: string;
}

export function submitOrder(input: CreateOrderInput): Promise<CreateOrderResponse> {
  return api<CreateOrderResponse>("/orders", { method: "POST", body: input, auth: true });
}

export function fetchMyOrders(): Promise<Order[]> {
  return api<Order[]>("/orders", { auth: true });
}

export function fetchOrder(orderId: string): Promise<Order> {
  return api<Order>(`/orders/${orderId}`, { auth: true });
}