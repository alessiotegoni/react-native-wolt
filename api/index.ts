import { MenuService } from "./menu";
import { OrderService } from "./order";
import { RestaurantService } from "./restaurant";

/**
 * API Client - Central access point for all API services
 *
 * Usage:
 * ```typescript
 * import { api } from '@/api';
 *
 * // Get all restaurants
 * const restaurants = await api.restaurant.getAll();
 *
 * // Get menu for a restaurant
 * const menu = await api.menu.getMenu('rest_001');
 *
 * // Create an order
 * const result = await api.order.createOrder(orderData);
 * ```
 */
class ApiClient {
  /**
   * Restaurant-related API calls
   */
  readonly restaurant = RestaurantService.getInstance();

  /**
   * Menu and dish-related API calls
   */
  readonly menu = MenuService.getInstance();

  /**
   * Order-related API calls
   */
  readonly order = OrderService.getInstance();
}

/**
 * Main API instance - Use this to access all API services
 */
export const api = new ApiClient();

// Export individual services for direct access if needed
export { MenuService } from "./menu";
export { OrderService } from "./order";
export type { OrderData } from "./order";
export { RestaurantService } from "./restaurant";
