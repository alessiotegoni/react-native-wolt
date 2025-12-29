import MenuItem from "@/components/MenuItem";
import { Colors } from "@/constants/theme";
import { useDishes } from "@/hooks/use-menu";
import { Feather, Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollOffset,
  ZoomIn,
  ZoomOut,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const AnimatedTouchableOpacity =
  Animated.createAnimatedComponent(TouchableOpacity);

export default function RestaurantSearchScreen() {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();

  const flatListRef = useAnimatedRef<FlatList>();
  const flatListScrollOffset = useScrollOffset(flatListRef);

  const [query, setQuery] = React.useState("");

  const { data: dishes, isLoading } = useDishes(id as string, query);

  const headerStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      flatListScrollOffset.value,
      [0, 20],
      [Colors.background, Colors.primaryLight]
    );

    const shadowOpacity = interpolate(
      flatListScrollOffset.value,
      [0, 20],
      [0, 0.05]
    );

    return {
      backgroundColor,
      boxShadow: `0px 4px 10px 2px rgba(0, 0, 0, ${shadowOpacity})`,
    };
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <Animated.View
        style={[styles.header, { paddingTop: insets.top }, headerStyle]}
      >
        <View className="flex-row items-center gap-2 bg-surface-dark rounded-full h-12 p-1 px-3">
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={20} color={Colors.dark} />
          </TouchableOpacity>
          <TextInput
            className="flex-1"
            placeholder="Search within menu..."
            placeholderTextColor={Colors.muted}
            value={query}
            onChangeText={setQuery}
            autoFocus
          />
          {!!query && (
            <AnimatedTouchableOpacity
              entering={ZoomIn}
              exiting={ZoomOut}
              onPress={() => setQuery("")}
              style={styles.clearButton}
            >
              <Feather name="x" size={10} />
            </AnimatedTouchableOpacity>
          )}
        </View>
      </Animated.View>
      {!isLoading ? (
        <Animated.FlatList
          ref={flatListRef}
          data={query ? dishes : []}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <MenuItem dish={item} />}
          contentContainerStyle={{ flexGrow: 1 }}
          // 'handled': Il tocco passa ai figli (es. bottoni) se gestiscono l'evento onPress. Cliccare su spazi vuoti chiude la tastiera.
          // 'always': Il tocco passa SEMPRE ai figli. La tastiera non si chiude mai cliccando sulla lista (nemmeno negli spazi vuoti).
          keyboardShouldPersistTaps="handled"
          // 'on-drag': chiude la tastiera quando l'utente inizia a scorrere la lista.
          keyboardDismissMode="on-drag"
          ListEmptyComponent={
            !isLoading && (
              <View style={styles.emptyContainer}>
                <View style={styles.emptyIconContainer}>
                  <Ionicons
                    name="search-outline"
                    color={Colors.dark}
                    size={32}
                  />
                </View>
                <Text style={styles.emptyTitle}>No dishes found</Text>
                <Text style={styles.emptySubtitle}>
                  Try searching for something else
                </Text>
              </View>
            )
          }
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator />
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  clearButton: {
    backgroundColor: "#f8f9fa",
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#f8f9fa",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.dark,
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.muted,
  },
});
