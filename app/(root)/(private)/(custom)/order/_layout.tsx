import React from "react";
import { Stack, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";

export default function OrderLayout() {
  const router = useRouter();

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
          contentStyle: { backgroundColor: "#fff" },
        }}
      />
      <Stack.Screen
        name="checkout"
        options={{
          title: "",
          contentStyle: { backgroundColor: "#fff" },
        }}
      />
      <Stack.Screen
        name="schedule"
        options={{
          headerTitle: "Schedule delivery",
          presentation: "formSheet",
          sheetAllowedDetents: [0.5],
          sheetCornerRadius: 30,
          animation: "fade_from_bottom",
          sheetElevation: 100,
          contentStyle: { backgroundColor: "#fff" },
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
