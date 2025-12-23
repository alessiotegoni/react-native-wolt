import { Stack } from "@/components/Stack";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Platform, TouchableOpacity } from "react-native";
import Transition from "react-native-screen-transitions";

export default function PrivateLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="(modal)/map"
        options={{
          ...Transition.Presets.SharedAppleMusic({ sharedBoundTag: "" }),
        }}
      />
      <Stack.Screen
        name="(modal)/(restaurant)/[id]"
        options={{
          ...Transition.Presets.DraggableCard(),
        }}
      />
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
