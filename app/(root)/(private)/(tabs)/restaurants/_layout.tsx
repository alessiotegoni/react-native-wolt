import { View, Text } from "react-native";
import React from "react";
import { Stack } from "expo-router";

export default function RestaurantsLayout() {
  return (
    <Stack screenOptions={{ contentStyle: { backgroundColor: "#fff" } }}>
      <Stack.Screen name="index" />
    </Stack>
  );
}
