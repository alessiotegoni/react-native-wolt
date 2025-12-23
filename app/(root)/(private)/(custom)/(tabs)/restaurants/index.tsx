import { View, Text } from "react-native";
import React from "react";
import RestaurantList from "@/components/RestaurantList";
import Animated, {
  useAnimatedRef,
  // useAnimatedScrollHandler,
  // useSharedValue,
  useScrollOffset,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import CategoryList from "@/components/CategoryList";
import RestaurantHeader from "@/components/RestaurantHeader";

export default function ReastaurantsScreen() {
  const insets = useSafeAreaInsets();

  const ref = useAnimatedRef<Animated.ScrollView>()
  const scrollOffset = useScrollOffset(ref)

  // const scrollOffset = useSharedValue(0);
  // const scrollHandler = useAnimatedScrollHandler({
  //   onScroll: (e) => {
  //     scrollOffset.value = e.contentOffset.y;
  //   },
  // });

  return (
    <View className="flex-1">
      <RestaurantHeader title="Restaurants" scrollOffset={scrollOffset} />
      <Animated.ScrollView
        // onScroll={scrollHandler}
        ref={ref}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 60 + insets.top }}
      >
        <Text className="font-nunito-bold text-4xl px-4">Reastaurants</Text>
        <CategoryList />
        <Text className="text-2xl font-nunito-semibold px-4">
          All restaurants
        </Text>
        <RestaurantList />
      </Animated.ScrollView>
    </View>
  );
}
