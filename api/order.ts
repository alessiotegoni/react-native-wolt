import type { CartItem } from "@/hooks/use-cartstore";

export interface OrderData {
  items: CartItem[];
  restaurantId: string;
  deliveryMode: "delivery" | "pickup";
  deliveryAddress?: string;
  leaveAtDoor: boolean;
  sendAsGift: boolean;
  deliveryTime: "standard" | "schedule";
  selectedTimeSlot?: string;
  tipAmount: number;
  paymentMethod: "applepay" | "card";
  subtotal: number;
  serviceFee: number;
  deliveryFee: number;
  total: number;
}

/**
 * Order Service - Handles all order-related API calls
 * Implements Singleton pattern for better testability and future extensibility
 */
export class OrderService {
  private static instance: OrderService;

  private constructor() {
    // Private constructor prevents direct instantiation
  }

  /**
   * Get the singleton instance
   */
  static getInstance(): OrderService {
    if (!OrderService.instance) {
      OrderService.instance = new OrderService();
    }
    return OrderService.instance;
  }

  /**
   * Create a new order
   */
  async createOrder(
    orderData: OrderData
  ): Promise<{ orderId: string; success: boolean }> {
    // TODO: Replace with actual API call when backend is ready
    // return fetch('/api/orders', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(orderData)
    // }).then(res => res.json());

    console.log("Creating order:", orderData);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
      orderId: `ORDER_${Date.now()}`,
      success: true,
    };
  }

  /**
   * Calculate fees based on cart total and distance
   */
  calculateFees(
    cartTotal: number,
    distanceKm: number = 2.5
  ): { serviceFee: number; deliveryFee: number } {
    // TODO: Replace with actual backend calculation
    const serviceFee = 0.83; // Fixed service fee
    const deliveryFee = distanceKm <= 3 ? 1.9 : 1.9 + (distanceKm - 3) * 0.5;

    return {
      serviceFee: Number(serviceFee.toFixed(2)),
      deliveryFee: Number(deliveryFee.toFixed(2)),
    };
  }
}
