import { api } from "@/api";
import { Colors } from "@/constants/theme";
import { useQuery } from "@tanstack/react-query";

/**
 * Hook to fetch all restaurants
 */
export const useRestaurants = () => {
  return useQuery({
    queryKey: ["restaurants"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return api.restaurant.getAll();
    },
  });
};

/**
 * Hook to fetch a single restaurant by ID
 */
export const useRestaurant = (id: string) => {
  return useQuery({
    queryKey: ["restaurant", id],
    queryFn: () => api.restaurant.getById(id),
    enabled: !!id,
  });
};

/**
 * Hook to fetch restaurant markers for map
 */
export const useRestaurantMarkers = () => {
  const restaurantMarkers = useQuery({
    queryKey: ["restaurant-markers"],
    queryFn: api.restaurant.getMarkers,
  });

  const markers =
    restaurantMarkers.data?.map((marker) => ({
      id: marker.id,
      title: marker.name,
      coordinates: { latitude: marker.latitude, longitude: marker.longitude },
      tintColor: Colors.muted,
      sistemImage: "circle.fill",
    })) ?? [];

  return { ...restaurantMarkers, data: markers };
};
