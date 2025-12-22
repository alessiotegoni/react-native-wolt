import { Ionicons } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import React from "react";
import { Platform, TouchableOpacity } from "react-native";

export default function PrivateLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="(modal)/map" />
      <Stack.Screen name="(modal)/(restaurant)/[id]" />
      <Stack.Screen
        name="(modal)/location"
        options={{
          headerShown: true,
          headerTitle: "",
          contentStyle: { backgroundColor: "#fff" },
          presentation: "formSheet",
          sheetAllowedDetents: [0.7],
          sheetCornerRadius: 30,
          sheetGrabberVisible: true,
          headerShadowVisible: false,
          headerRight: (p) => (
            <TouchableOpacity
              onPress={() => router.dismiss()}
              className="bg-surface-dark rounded-full size-10 flex justify-center items-center"
            >
              <Ionicons name="close-sharp" size={28} />
            </TouchableOpacity>
          ),
        }}
      />
      <Stack.Screen
        name="(modal)/filter"
        options={{
          headerShown: true,
          headerTitle: "",
          contentStyle: { backgroundColor: "#fff" },
          presentation: "formSheet",
          sheetAllowedDetents: Platform.OS === "ios" ? "fitToContents" : [0.7],
          sheetCornerRadius: 30,
          sheetGrabberVisible: true,
          headerShadowVisible: false,
          headerRight: (p) => (
            <TouchableOpacity
              onPress={() => router.dismiss()}
              className="bg-surface-dark rounded-full size-10 flex justify-center items-center"
            >
              <Ionicons name="close-sharp" size={28} />
            </TouchableOpacity>
          ),
        }}
      />
    </Stack>
  );
}
