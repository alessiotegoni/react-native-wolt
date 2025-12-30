import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SectionList,
  Dimensions,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import Animated, {
  AnimatedRef,
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Dish, MenuCategory } from "@/data/restaurant_menu";
import { Colors } from "@/constants/theme";

interface CategoryTabs {
  menu: MenuCategory[] | undefined;
  sectionListRef: AnimatedRef<SectionList<Dish>>;
  scrollOffset: SharedValue<number>;
  activeCategory: number
  onActiveCategoryChange: (idx: number) => void;
}

const { width } = Dimensions.get("window");
const STICKY_THRESHOLD_START = 260;
const STICKY_THRESHOLD_END = 320;

export default function CategoryTabs({
  menu,
  sectionListRef,
  scrollOffset,
  activeCategory,
  onActiveCategoryChange,
}: CategoryTabs) {
  const categoryScrollRef = useRef<ScrollView>(null);
  const categoryTabWidth = 100;

  const insets = useSafeAreaInsets();

  const tabsOverlayStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [STICKY_THRESHOLD_START, STICKY_THRESHOLD_END],
      [0, 1],
      Extrapolation.CLAMP
    );

    return { opacity };
  });

  function handleCategoryPress(idx: number) {
    onActiveCategoryChange(idx);
    sectionListRef.current?.scrollToLocation({
      sectionIndex: idx,
      itemIndex: 0,
      viewOffset: insets.top + 100,
    });

    // scrollCategoryTabIntoView(idx)
  }

  useEffect(() => {
    categoryScrollRef.current?.scrollTo({
      x: activeCategory * categoryTabWidth - width / 2 + categoryTabWidth / 2,
    });
  }, [activeCategory]);

  //   function scrollCategoryTabIntoView(idx: number) {
  // categoryScrollRef.current?.scrollTo({
  //   x: activeCategory * categoryTabWidth - width / 2 + categoryTabWidth / 2,
  // });
  //   }

  return (
    <Animated.View
      style={[
        styles.stickyTabsOverlay,
        { top: insets.top + 60 },
        tabsOverlayStyle,
      ]}
    >
      <View style={styles.categoryTabsContainer}>
        <ScrollView
          ref={categoryScrollRef}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryTabs}
          horizontal
        >
          {menu?.map((m, idx) => (
            <TouchableOpacity
              key={m.category}
              style={[
                styles.categoryTab,
                activeCategory === idx && styles.categoryTabActive,
              ]}
              onPress={() => handleCategoryPress(idx)}
            >
              <Text
                style={[
                  styles.categoryTabText,
                  activeCategory === idx && styles.categoryTabTextActive,
                ]}
              >
                {m.category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  stickyTabsOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    zIndex: 100,
    backgroundColor: "#fff",
  },
  categoryTabsContainer: {
    boxShadow: "0px 4px 2px -2px rgba(0, 0, 0, 0.1)",
  },
  categoryTabs: {
    paddingTop: 12,
    paddingHorizontal: 16,
    gap: 20,
  },
  categoryTab: {
    paddingBottom: 12,
  },
  categoryTabActive: {
    borderBottomWidth: 3,
    borderBottomColor: Colors.secondary,
  },
  categoryTabText: {
    fontSize: 15,
    color: Colors.muted,
    fontWeight: "500",
  },
  categoryTabTextActive: {
    color: Colors.secondary,
    fontWeight: "600",
  },
});
