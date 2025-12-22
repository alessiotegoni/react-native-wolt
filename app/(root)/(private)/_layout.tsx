import React from "react";
import { router, Stack } from "expo-router";
import { TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function PrivateLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="(modal)/location"
        options={{
          // contentStyle: { backgroundColor: "#fff" },
          presentation: "formSheet",
          sheetAllowedDetents: [0.7],
          sheetCornerRadius: 30,
          sheetGrabberVisible: true,
          headerShadowVisible: false,
          headerRight: (p) => (
            <TouchableOpacity
              onPress={() => router.dismiss()}
              className="p-1 rounded-4"
            >
              <Ionicons name="close-sharp" size={28} />
            </TouchableOpacity>
          ),
        }}
      />
    </Stack>
  );
}
