import { View, Text } from "react-native";
import React from "react";
import RestaurantList from "@/components/RestaurantList";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { cn } from "@/utils";
import CategoryList from "@/components/CategoryList";

export default function ReastaurantsScreen() {
  const insets = useSafeAreaInsets();
  
  return (
    <View className="flex-1">
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 60 + insets.top }}
      >
        <Text className="font-nunito-bold text-4xl px-4">Reastaurants</Text>
        <CategoryList />
        <Text className="text-2xl font-nunito-semibold px-4">
          All reastaurants
        </Text>
        <RestaurantList />
      </Animated.ScrollView>
    </View>
  );
}
