import { View, Text } from "react-native";
import React from "react";
import { useLocalSearchParams } from "expo-router";
import { useRestaurant } from "@/hooks/use-restaurants";

export default function RestaurantScreen() {
  const { id } = useLocalSearchParams();

  const { data, isLoading } = useRestaurant(id as string);

  console.log(data);

  return (
    <View className="flex-1 bg-amber-300">
      <Text>RestaurantScreen</Text>
    </View>
  );
}
