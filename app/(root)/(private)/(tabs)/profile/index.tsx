import { Text, ScrollView } from "react-native";
import React from "react";

export default function ProfileScreen() {
  return (
    <ScrollView
      // Decide se mostrare in contenuto al proprio interno
      // wrappato dentro una safe area sotto un eventuale stack title (default no)
      contentInsetAdjustmentBehavior="automatic"
      className="flex-1"
    >
      <Text>ciua</Text>
    </ScrollView>
  );
}
