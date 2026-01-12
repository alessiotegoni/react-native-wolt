import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { Colors } from "@/constants/theme";
import { useRouter } from "expo-router";
import { DateTimePicker } from "@expo/ui/jetpack-compose";

export default function ScheduleScreen() {
  const router = useRouter();

  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(today);

  const handleConfirm = () => {
    router.dismiss();
  };

  return (
    <View style={styles.container}>
      <DateTimePicker
        onDateSelected={setSelectedDate}
        displayedComponents="date"
        initialDate={selectedDate.toISOString()}
        variant="picker"
      />
      <TouchableOpacity style={styles.button} onPress={handleConfirm}>
        <Text style={styles.buttonText}>Confirm</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  button: {
    marginTop: 40,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.secondary,
    boxShadow: "0px 4px 12px rgba(0, 157, 224, 0.3)",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "rgb(255, 255, 255)",
  },
});
