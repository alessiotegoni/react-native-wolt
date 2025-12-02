import type { RestaurantMarker } from "@/data/restaurant_markers";
import { restaurantMarkers } from "@/data/restaurant_markers";
import type { Restaurant } from "@/data/restaurants";
import { restaurants } from "@/data/restaurants";

/**
 * Restaurant Service - Handles all restaurant-related API calls
 * Implements Singleton pattern for better testability and future extensibility
 */
export class RestaurantService {
  private static instance: RestaurantService;

  private constructor() {
    // Private constructor prevents direct instantiation
  }

  /**
   * Get the singleton instance
   */
  static getInstance(): RestaurantService {
    if (!RestaurantService.instance) {
      RestaurantService.instance = new RestaurantService();
    }
    return RestaurantService.instance;
  }

  /**
   * Get all restaurants
   */
  async getAll(): Promise<Restaurant[]> {
    // TODO: Replace with API call when backend is ready
    // return fetch('/api/restaurants').then(res => res.json());
    return Promise.resolve(restaurants);
  }

  /**
   * Get a single restaurant by ID
   */
  async getById(id: string): Promise<Restaurant | undefined> {
    // TODO: Replace with API call when backend is ready
    // return fetch(`/api/restaurants/${id}`).then(res => res.json());
    return Promise.resolve(restaurants.find((r) => r.id === id));
  }

  /**
   * Get all restaurant markers for map display
   */
  async getMarkers(): Promise<RestaurantMarker[]> {
    // TODO: Replace with API call when backend is ready
    // return fetch('/api/restaurants/markers').then(res => res.json());
    return Promise.resolve(restaurantMarkers);
  }

  /**
   * Search restaurants by query
   */
  async search(query: string): Promise<Restaurant[]> {
    // TODO: Replace with API call when backend is ready
    // return fetch(`/api/restaurants/search?q=${query}`).then(res => res.json());
    const lowerQuery = query.toLowerCase();
    return Promise.resolve(
      restaurants.filter(
        (r) =>
          r.name.toLowerCase().includes(lowerQuery) ||
          r.description.toLowerCase().includes(lowerQuery) ||
          r.cuisine.some((c) => c.toLowerCase().includes(lowerQuery))
      )
    );
  }

  /**
   * Filter restaurants by cuisine
   */
  async filterByCuisine(cuisine: string): Promise<Restaurant[]> {
    // TODO: Replace with API call when backend is ready
    // return fetch(`/api/restaurants?cuisine=${cuisine}`).then(res => res.json());
    return Promise.resolve(
      restaurants.filter((r) => r.cuisine.includes(cuisine))
    );
  }
}
