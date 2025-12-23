import { Colors } from "@/constants/theme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Link } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface RestaurantHeaderProps {
  title: string;
  scrollOffset: SharedValue<number>;
}

const SCROLL_THRESHOLD = 60;

export default function RestaurantHeader({
  title,
  scrollOffset,
}: RestaurantHeaderProps) {
  const insets = useSafeAreaInsets();

  /*
    --- 📘 GUIDA ALLE ANIMAZIONI (REANIMATED) ---

    1. useAnimatedStyle:
       Le animazioni in React Native non devono bloccare il "Thread Javascript" (dove gira la logica dell'app).
       Questo hook ci permette di creare stili che girano sul "UI Thread" (nativo), super fluidi a 60fps.
       React NON si ri-renderizza quando questi valori cambiano. È magia nativa.
  */

  const header1Styles = useAnimatedStyle(() => {
    /*
      2. INTERPOLATE (Il Traduttore):
      La funzione interpolate serve a trasformare un numero in un altro numero.
      Immaginala come un traduttore: "Se lo scroll è X, allora l'opacità deve essere Y".
    */
    const opacity = interpolate(
      // [INPUT] IL VALORE CHE CAMBIA (Il Trigger)
      // Qui ascoltiamo i pixel scrollati (es. 0, 10, 50, 100...)
      scrollOffset.value,

      // [INPUT RANGE] LA DOMANDA ("Se il valore è tra...")
      // Stiamo dicendo: "Analizza lo scroll da 0px fino a 36px" (60 * 0.6)
      [0, SCROLL_THRESHOLD * 0.3],

      // [OUTPUT RANGE] LA RISPOSTA ("...allora restituisci...")
      // Qui mappiamo i valori sopra.
      // - Se scroll è 0 (inizio) -> Opacità 1 (visibile)
      // - Se scroll è 36 (fine) -> Opacità 0 (invisibile)
      // I valori intermedi sono calcolati automaticamente (es. scroll 18 -> opacità 0.5)
      [1, 0],

      // [EXTRAPOLATION] IL LIMITE
      // CLAMP significa "Blocca". Se lo scroll va oltre 36 (es. 1000px),
      // non continuare a calcolare opacità negativa (-50). Fermati all'ultimo valore valido (0).
      Extrapolation.CLAMP
    );
    const translateY = interpolate(
      scrollOffset.value,
      [0, SCROLL_THRESHOLD * 0.6],
      [0, -10],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      transform: [{ translateY }],
      pointerEvents: opacity > 0.5 ? "auto" : "none",
    };
  });

  const header2Styles = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [0, SCROLL_THRESHOLD * 0.6], // Stesso range di input (0px -> 36px)
      [0, 1], // OUTPUT INVERTITO: da 0 (invisibile) a 1 (visibile)
      Extrapolation.CLAMP
    );

    const translateY = interpolate(
      scrollOffset.value,
      [0, SCROLL_THRESHOLD * 0.8],
      [-10, 0],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      transform: [{ translateY }],
      pointerEvents: opacity > 0.5 ? "auto" : "none",
    };
  });

  const shadowStyles = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [0, SCROLL_THRESHOLD],
      [0, 1],
      Extrapolation.CLAMP
    );

    return { shadowOpacity: opacity * 0.1, elevation: opacity * 4 };
  });

  const header2TitleStyles = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollOffset.value,
      [0, SCROLL_THRESHOLD + 10],
      [0, 1],
      Extrapolation.CLAMP
    );
    const translateY = interpolate(
      scrollOffset.value,
      [0, SCROLL_THRESHOLD + 10],
      [-10, 0],
      Extrapolation.CLAMP
    );

    return { opacity, transform: [{ translateY }] };
  });

  return (
    <Animated.View
      style={[styles.headerContainer, shadowStyles, { paddingTop: insets.top }]}
    >
      <Animated.View style={[styles.header1, header1Styles]}>
        <Link href="/(root)/(private)/(modals)/location" asChild>
          <TouchableOpacity style={styles.locationButton}>
            <View style={styles.locationButtonIcon}>
              <Ionicons name="business-outline" size={16} />
            </View>
            <Text style={styles.locationText}>London</Text>
            <Ionicons name="chevron-down" size={15} />
          </TouchableOpacity>
        </Link>
        <View style={styles.rightIcons}>
          <Link href={`/(root)/(private)/(modals)/filter`} asChild>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="filter" size={20} />
            </TouchableOpacity>
          </Link>
          <Link href="/(root)/(private)/(custom)/map" asChild>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="map-outline" size={20} />
            </TouchableOpacity>
          </Link>
        </View>
      </Animated.View>
      <Animated.View style={[styles.header2, header2Styles]}>
        <View style={styles.centerContent}>
          <Animated.Text style={[styles.titleSmall, header2TitleStyles]}>
            {title}
          </Animated.Text>
          <Link href="/(root)/(private)/(modals)/location" asChild>
            <TouchableOpacity style={styles.locationSmall}>
              <Text style={styles.locationText}>London</Text>
              <Ionicons name="chevron-down" size={15} />
            </TouchableOpacity>
          </Link>
        </View>
        <View style={styles.rightIcons}>
          <Link href={`/(root)/(private)/(modals)/filter`} asChild>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="filter" size={20} />
            </TouchableOpacity>
          </Link>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    zIndex: 100,
    // boxShadow: "0px 2px 4px -2px rgba(0, 0, 0, 0.2)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  header1: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  header2: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  locationText: {
    fontSize: 14,
    fontWeight: "600",
  },
  locationButton: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    gap: 6,
  },
  locationButtonIcon: {
    borderRadius: 20,
    backgroundColor: Colors.light,
    padding: 10,
  },
  rightIcons: {
    flexDirection: "row",
    gap: 8,
  },
  iconButton: {
    width: 40,
    height: 40,
    backgroundColor: Colors.light,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  centerContent: {
    flex: 1,
    alignItems: "center",
    paddingLeft: 40,
  },
  titleSmall: {
    fontSize: 16,
    fontWeight: 700,
    marginBottom: 2,
  },
  locationSmall: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  locationSmallText: {
    fontSize: 12,
    color: Colors.muted,
  },
});
