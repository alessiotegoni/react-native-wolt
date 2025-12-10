import { View, Text, Button, TouchableOpacity } from "react-native";
import React from "react";
import useUserStore from "@/hooks/use-userstore";

export default function DiscoveryScreen() {
  const { setIsGuest } = useUserStore();

  return (
    <View>
      <Text>DiscoveryScreen</Text>
      <TouchableOpacity onPress={() => setIsGuest(false)}>
        <Text>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}
