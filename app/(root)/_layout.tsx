import useUserStore from "@/hooks/use-userstore";
import { Stack } from "expo-router";
import React from "react";

export default function AppLayout() {
  const { isGuest, user } = useUserStore();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Protezione delle routes */}
      <Stack.Protected guard={isGuest || user}>
        <Stack.Screen name="(private)" />
      </Stack.Protected>
      <Stack.Protected guard={!isGuest && !user}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}
