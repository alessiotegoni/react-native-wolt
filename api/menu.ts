import type { Dish, MenuCategory } from "@/data/restaurant_menu";
import { pizzaPerfettoMenu } from "@/data/restaurant_menu";

/**
 * Menu Service - Handles all menu and dish-related API calls
 * Implements Singleton pattern for better testability and future extensibility
 */
export class MenuService {
  private static instance: MenuService;

  private constructor() {
    // Private constructor prevents direct instantiation
  }

  /**
   * Get the singleton instance
   */
  static getInstance(): MenuService {
    if (!MenuService.instance) {
      MenuService.instance = new MenuService();
    }
    return MenuService.instance;
  }

  /**
   * Get menu for a specific restaurant
   */
  async getMenu(restaurantId: string): Promise<MenuCategory[]> {
    // TODO: Replace with API call when backend is ready
    // return fetch(`/api/restaurants/${restaurantId}/menu`).then(res => res.json());

    // For now, we only have menu data for Pizza Perfetto
    if (restaurantId === "rest_001") {
      return Promise.resolve(pizzaPerfettoMenu);
    }
    return Promise.resolve([]);
  }

  /**
   * Get a single dish by ID
   */
  async getDishById(dishId: number): Promise<Dish | undefined> {
    // TODO: Replace with API call when backend is ready
    // return fetch(`/api/dishes/${dishId}`).then(res => res.json());
    const allDishes = pizzaPerfettoMenu.flatMap((category) => category.dishes);
    const result = allDishes.find((dish) => dish.id === dishId);
    return Promise.resolve(result);
  }

  /**
   * Get all dishes across all categories
   */
  async getAllDishes(restaurantId: string, query = ""): Promise<Dish[]> {
    // TODO: Replace with API call when backend is ready
    // return fetch(`/api/restaurants/${restaurantId}/dishes`).then(res => res.json());
    const menu = await this.getMenu(restaurantId);
    const dishes = menu.flatMap((category) => category.dishes);
    const filteredDishes = dishes.filter(
      (d) => d.name.includes(query) || d.description.includes(query)
    );

    return Promise.resolve(filteredDishes);
  }

  /**
   * Get popular dishes for a restaurant
   */
  async getPopularDishes(restaurantId: string): Promise<Dish[]> {
    // TODO: Replace with API call when backend is ready
    // return fetch(`/api/restaurants/${restaurantId}/dishes/popular`).then(res => res.json());
    const allDishes = await this.getAllDishes(restaurantId);
    return Promise.resolve(allDishes.filter((dish) => dish.isPopular));
  }
}
