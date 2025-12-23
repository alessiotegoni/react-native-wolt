import { Colors } from "@/constants/theme";
import { Restaurant } from "@/data/restaurants";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface RestaurantDetailsHeaderProps {
  scrollOffset: SharedValue<number>;
  restaurant: Restaurant;
}

export default function RestaurantDetailsHeader({
  restaurant,
  scrollOffset,
}: RestaurantDetailsHeaderProps) {
  const insets = useSafeAreaInsets();

  const searchBarContentStyle = useAnimatedStyle(() => {
    const percent = interpolate(
      scrollOffset.value,
      [0, 100],
      [50, 0],
      Extrapolation.CLAMP
    );
    const translate = interpolate(
      scrollOffset.value,
      [0, 100],
      [-50, 0],
      Extrapolation.CLAMP
    );
    const marginLeft = interpolate(
      scrollOffset.value,
      [0, 100],
      [0, 16],
      Extrapolation.CLAMP
    );

    return {
      left: `${percent}%`,
      transform: [{ translateX: `${translate}%` }],
      marginLeft,
    };
  });

  const searchTextStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [0, 30],
      [1, 0],
      Extrapolation.CLAMP
    );

    return { opacity };
  });

  const restaurantNameTextStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [30, 100],
      [0, 1],
      Extrapolation.CLAMP
    );

    return { opacity };
  });

  return (
    <Animated.View style={[styles.headerContainer, { paddingTop: insets.top }]}>
      <View style={styles.headerContent}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={25} />
        </TouchableOpacity>

        <Animated.View style={[styles.searchBar]}>
          <Animated.View
            style={[styles.searchBarContent, searchBarContentStyle]}
          >
            <Ionicons name="search" size={20} color={Colors.dark} />
            <View>
              <Animated.Text
                style={[
                  { color: Colors.dark, fontWeight: "600" },
                  searchTextStyle,
                ]}
              >
                Search
              </Animated.Text>
              <Animated.Text
                numberOfLines={1}
                style={[
                  {
                    color: Colors.dark,
                    position: "absolute",
                    left: 0,
                    fontWeight: "600",
                    width: 200,
                  },
                   restaurantNameTextStyle,
                ]}
              >
                {restaurant.name}
              </Animated.Text>
            </View>
          </Animated.View>
        </Animated.View>

        <View style={{ width: 40, height: 40 }} />

        <Animated.View style={[styles.iconButton]}>
          <Ionicons name="heart-outline" size={24} />
        </Animated.View>
        <Animated.View style={[styles.iconButton]}>
          <Ionicons name="ellipsis-horizontal" size={24} />
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    boxShadow: "0px 4px 2px -2px rgba(0, 0, 0, 0.05)",
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.light,
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0px 4px 2px -2px rgba(0, 0, 0, 0.1)",
  },
  searchBar: {
    height: 40,
    flex: 1,
    borderRadius: 20,
    gap: 8,
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  searchBarContent: {
    position: "absolute",
    flexDirection: "row",
    alignItems: "center",
    height: "100%",
    gap: 8,
  },
  iconButton: {
    position: "absolute",
    width: 40,
    height: 40,
    top: 12,
    right: 16,
    borderRadius: 20,
    backgroundColor: Colors.light,
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0px 4px 2px -2px rgba(0, 0, 0, 0.1)",
  },
});
