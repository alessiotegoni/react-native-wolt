import { api } from '@/api';
import { useQuery } from '@tanstack/react-query';

/**
 * Hook to fetch menu for a restaurant
 */
export const useMenu = (restaurantId: string) => {
  return useQuery({
    queryKey: ['menu', restaurantId],
    queryFn: () => api.menu.getMenu(restaurantId),
    enabled: !!restaurantId,
  });
};

/**
 * Hook to fetch a single dish by ID
 */
export const useDish = (dishId: number) => {
  return useQuery({
    queryKey: ['dish', dishId],
    queryFn: () => api.menu.getDishById(dishId),
    enabled: !!dishId,
  });
};

/**
 * Hook to fetch popular dishes for a restaurant
 */
export const usePopularDishes = (restaurantId: string) => {
  return useQuery({
    queryKey: ['dishes', 'popular', restaurantId],
    queryFn: () => api.menu.getPopularDishes(restaurantId),
    enabled: !!restaurantId,
  });
};
