import React from "react";
import { Stack } from "expo-router";

export default function PublicLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen
        name="other-options"
        options={{
          presentation: "formSheet",
          title: "",
          headerShadowVisible: false,
          sheetCornerRadius: 30,
          sheetAllowedDetents: [0.6], // Altezza dello sheet (drawer su web). Settabile anche fitToContent
        }}
      />
    </Stack>
  );
}
