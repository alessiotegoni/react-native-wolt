import { Stack } from "@/components/Stack";
import React from "react";
import Transition from "react-native-screen-transitions";

export default function CustomLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="map"
        options={{
          ...Transition.Presets.SharedAppleMusic({
            sharedBoundTag: "",
          }),
        }}
      />
      <Stack.Screen
        name="(restaurant)/[id]"
        options={{
          ...Transition.Presets.DraggableCard()
        }}
      />
    </Stack>
  );
}
