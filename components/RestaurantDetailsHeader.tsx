import { Colors } from "@/constants/theme";
import { Restaurant } from "@/data/restaurants";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { router } from "expo-router";
import React from "react";
import { Platform, StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  interpolateColor,
  SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
// import { Button, ContextMenu } from "@expo/ui/jetpack-compose";

interface RestaurantDetailsHeaderProps {
  scrollOffset: SharedValue<number>;
  restaurant: Restaurant;
}

const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);
const AnimatedIonicons = Animated.createAnimatedComponent(Ionicons);

const isIOS = Platform.OS === "ios";

export default function RestaurantDetailsHeader({
  restaurant,
  scrollOffset,
}: RestaurantDetailsHeaderProps) {
  const insets = useSafeAreaInsets();

  // Search Bar Animation (Center -> Left)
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

  // Text Cross-Fade (Search -> Restaurant Name)
  const searchTextStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [0, 50],
      [1, 0],
      Extrapolation.CLAMP
    );
    return { opacity };
  });

  const restaurantNameTextStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [50, 100],
      [0, 1],
      Extrapolation.CLAMP
    );
    return { opacity };
  });

  // Header Background (Transparent -> White)
  const headerBackgroundStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [0, 100],
      [0, 1],
      Extrapolation.CLAMP
    );
    return { opacity, backgroundColor: "#fff" };
  });

  // Color Animation (White -> Dark)
  const contentColorStyle = useAnimatedStyle(() => {
    const color = interpolateColor(
      scrollOffset.value,
      [0, 100],
      [Colors.light, Colors.dark]
    );
    return { color };
  });

  // Shared Style for "Glass to Solid" Buttons (Blur fades out, Solid fades in)
  const glassLayerStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [0, 100],
      [1, 0],
      Extrapolation.CLAMP
    );
    return { opacity };
  });

  const solidLayerStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [0, 100],
      [0, 1],
      Extrapolation.CLAMP
    );
    return { opacity };
  });

  // Right Icons Swapping
  const heartButtonStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [0, 80],
      [1, 0],
      Extrapolation.CLAMP
    );
    const scale = interpolate(
      scrollOffset.value,
      [0, 80],
      [1, 0.5],
      Extrapolation.CLAMP
    );
    return {
      opacity,
      transform: [{ scale }],
      display: opacity === 0 ? "none" : "flex",
    };
  });

  const ellipsisButtonStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [80, 100],
      [0, 1],
      Extrapolation.CLAMP
    );
    const scale = interpolate(
      scrollOffset.value,
      [0, 100],
      [0.5, 1],
      Extrapolation.CLAMP
    );
    return {
      opacity,
      transform: [{ scale }],
      display: opacity === 0 ? "none" : "flex",
    };
  });

  return (
    <View style={[styles.headerContainer, { paddingTop: insets.top }]}>
      {/* Animated White Header Background */}
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          // styles.headerShadow,
          headerBackgroundStyle,
        ]}
      />

      <View style={styles.headerContent}>
        {/* Back Button */}
        <TouchableOpacity
          style={styles.roundButton}
          onPress={() => router.back()}
        >
          {isIOS && (
            <AnimatedBlurView
              intensity={80}
              tint="light"
              style={[
                StyleSheet.absoluteFill,
                styles.blurContent,
                glassLayerStyle,
              ]}
            />
          )}
          <Animated.View
            style={[styles.solidButtonBackground, solidLayerStyle]}
          />
          <AnimatedIonicons
            name="chevron-back"
            size={25}
            style={contentColorStyle}
          />
        </TouchableOpacity>

        {/* Search Bar */}
        <Animated.View style={[styles.searchBar]}>
          {isIOS && (
            <AnimatedBlurView
              intensity={80}
              tint="light"
              style={[
                StyleSheet.absoluteFill,
                styles.blurContent,
                glassLayerStyle,
              ]}
            />
          )}
          <Animated.View
            style={[styles.solidSearchBackground, solidLayerStyle]}
          />

          <TouchableOpacity
            activeOpacity={1}
            style={{ flex: 1 }}
            onPress={() =>
              router.push(
                `/(root)/(private)/(custom)/(restaurant)/${restaurant.id}/search`
              )
            }
          >
            <Animated.View
              style={[styles.searchBarContent, searchBarContentStyle]}
            >
              <AnimatedIonicons
                name="search"
                size={20}
                style={contentColorStyle}
              />
              <View>
                <Animated.Text
                  style={[
                    { fontWeight: "600" },
                    searchTextStyle,
                    contentColorStyle,
                  ]}
                >
                  Search
                </Animated.Text>
                <Animated.Text
                  numberOfLines={1}
                  style={[
                    {
                      position: "absolute",
                      left: 0,
                      fontWeight: "600",
                      width: 200,
                    },
                    restaurantNameTextStyle,
                    contentColorStyle,
                  ]}
                >
                  {restaurant.name}
                </Animated.Text>
              </View>
            </Animated.View>
          </TouchableOpacity>
        </Animated.View>

        {/* Right Buttons Container - Overlaying Heart and Ellipsis */}
        <View style={styles.rightButtonsContainer}>
          {/* Heart Button (Initially Visible) */}
          <Animated.View style={[styles.actionWrapper, heartButtonStyle]}>
            <TouchableOpacity style={styles.roundButton}>
              {isIOS && (
                <AnimatedBlurView
                  intensity={80}
                  tint="light"
                  style={[
                    StyleSheet.absoluteFill,
                    styles.blurContent,
                    glassLayerStyle,
                  ]}
                />
              )}
              <Animated.View
                style={[styles.solidButtonBackground, solidLayerStyle]}
              />
              <AnimatedIonicons
                name="heart-outline"
                size={24}
                style={contentColorStyle}
              />
            </TouchableOpacity>
          </Animated.View>

          {/* Ellipsis Button (Initially Hidden) */}
          <Animated.View style={[styles.actionWrapperAbs, ellipsisButtonStyle]}>
            <TouchableOpacity style={styles.roundButton}>
              {isIOS && (
                <AnimatedBlurView
                  intensity={80}
                  tint="light"
                  style={[
                    StyleSheet.absoluteFill,
                    styles.blurContent,
                    glassLayerStyle,
                  ]}
                />
              )}
              <Animated.View
                style={[styles.solidButtonBackground, solidLayerStyle]}
              />
              <AnimatedIonicons
                name="ellipsis-horizontal"
                size={24}
                style={contentColorStyle}
              />
              {/* <ContextMenu style={{ width: 150, height: 50 }}>
                <ContextMenu.Items>
                  <Button
                    // elementColors={{
                    //   containerColor: "#0000ff",
                    //   contentColor: "#00ff00",
                    // }}
                    leadingIcon="rounded.Info"
                    onPress={() => console.log("Pressed1")}
                  >
                    More info
                  </Button>
                  <Button
                    leadingIcon='filled.Home'
                    // color="#ff0000"
                    onPress={() => console.log("Pressed2")}
                  >
                    Love it
                  </Button>
                </ContextMenu.Items>
                <ContextMenu.Trigger>
                  <Button
                    // leadingIcon="outlined.Info"
                    trailingIcon="outlined.Info"
                    variant="bordered"
                    // style={{ width: 150, height: 50 }}
                  >
                    Show menu
                  </Button>
                </ContextMenu.Trigger>
              </ContextMenu> */}
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },
  headerShadow: {
    boxShadow: "0px 4px 10px 2px rgba(0, 0, 0, 0.05)",
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  roundButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  solidButtonBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.light,
  },
  solidSearchBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.light,
  },
  blurContent: {
    backgroundColor:
      Platform.OS === "android" ? "rgba(255,255,255,0.6)" : "transparent",
  },
  searchBar: {
    height: 40,
    flex: 1,
    borderRadius: 20,
    overflow: "hidden",
  },
  searchBarContent: {
    position: "absolute",
    flexDirection: "row",
    alignItems: "center",
    height: "100%",
    gap: 8,
  },
  rightButtonsContainer: {
    width: 40,
    height: 40,
    position: "relative",
  },
  actionWrapper: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  actionWrapperAbs: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
});
