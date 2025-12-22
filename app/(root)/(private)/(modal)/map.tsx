import { Colors } from "@/constants/theme";
import { useRestaurantMarkers, useRestaurants } from "@/hooks/use-restaurants";
import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { AppleMaps, GoogleMaps } from "expo-maps";
import { Link, router } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  ActivityIndicator,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const RESTAURANT_CARD_WIDTH = 280;
const RESTAURANTS_GAP = 12;

export default function MapScreen() {
  const mapRef = useRef<AppleMaps.MapView | GoogleMaps.MapView>(null);

  const { data: restaurants, isLoading: isRestaurantsLoading } =
    useRestaurants();
  const { data: restaurantsMarkers, isLoading: isRestaurantsMarkersLoading } =
    useRestaurantMarkers();

  async function locateMe() {
    try {
      console.log("getting current position");

      // Try last known first (faster/safer)
      let location = await Location.getLastKnownPositionAsync();
      console.log("last known position", location);

      // If no last known, try current with lower accuracy (better for emulator)
      if (!location) {
        location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
      }

      if (location && mapRef.current) {
        console.log("Location found:", location);
        mapRef.current.setCameraPosition({
          coordinates: {
            latitude: 51.96,
            longitude: 7.63,
          },
          zoom: 14,
        });
      }
    } catch (error) {
      console.error("Error getting location:", error);
      // Optional: alert user if needed, but logging is enough for dev
    }
  }

  useEffect(() => {
    async function getCurentLocation() {
      const { granted } = await Location.requestForegroundPermissionsAsync();
      if (!granted) {
        console.log("Permission not granted");
        return;
      }

      locateMe();
    }

    getCurentLocation();
  }, []);

  // Funzione chiamata quando lo scroll si ferma (momentum end)
  function onScrollEnd(event: NativeSyntheticEvent<NativeScrollEvent>) {
    const x = event.nativeEvent.contentOffset.x;

    // 1. Calcolo dell'indice della card visibile
    // Dividiamo l'offset orizzontale (x) per la larghezza totale di un elemento (card + gap).
    // Math.round assicura che prendiamo l'indice più vicino se lo scroll si ferma a metà.
    const index = Math.round(x / (RESTAURANT_CARD_WIDTH + RESTAURANTS_GAP));

    // 2. Recupero del ristorante e del marker corrispondente
    const restaurant = restaurants?.[index];
    const marker = restaurantsMarkers?.find((m) => m.id === restaurant?.id);

    // 3. Aggiornamento della mappa
    // Se troviamo un marker valido, muoviamo la camera della mappa su quelle coordinate
    // per centrare il ristorante selezionato.
    if (marker && mapRef.current) {
      mapRef.current.setCameraPosition({
        coordinates: marker.coordinates,
        zoom: 30,
      });
    }
  }

  if (isRestaurantsLoading || isRestaurantsMarkersLoading) {
    return (
      <View className="flex-1 justify-center">
        <ActivityIndicator size="large" color={Colors.secondary} />
      </View>
    );
  }

  if (!["ios", "android"].includes(Platform.OS)) {
    return (
      <View className="flex-1 items-center">
        <Text>Maps are only supported on android or IOS</Text>
      </View>
    );
  }

  const MapView = Platform.OS === "android" ? GoogleMaps.View : AppleMaps.View;

  return (
    <>
      <SafeAreaView style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.dismiss()}
        >
          <Ionicons name="chevron-back" size={22} color={Colors.muted} />
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <Link href={`/(root)/(private)/(modal)/filter`} asChild>
            <TouchableOpacity style={styles.backButton}>
              <Ionicons name="filter" size={22} />
            </TouchableOpacity>
          </Link>
          <TouchableOpacity style={styles.backButton} onPress={locateMe}>
            <Ionicons name="locate-outline" size={22} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        markers={restaurantsMarkers}
        properties={{
          isTrafficEnabled: false,
          selectionEnabled: false,
          isMyLocationEnabled: false,
        }}
        annotations={[]}
        polylines={[]}
        uiSettings={{
          compassEnabled: false,
          myLocationButtonEnabled: false,
        }}
        onMarkerClick={(marker) =>
          router.push({
            pathname: "/(root)/(private)/(modal)/(restaurant)/[id]",
            params: { id: marker.id || 0 },
          })
        }
      />
      <View style={styles.footerScroll}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          // snapToInterval deve essere uguale alla larghezza totale di un elemento (Width + Gap)
          // Questo fa sì che lo scroll si "agganci" perfettamente a ogni card.
          snapToInterval={RESTAURANT_CARD_WIDTH + RESTAURANTS_GAP}
          // decelerationRate="fast" riduce l'inerzia dello scroll.
          // È fondamentale per l'effetto "snap": appena lasci il dito, lo scroll si ferma subito
          // sulla card successiva ("fast"), invece di scivolare via ("normal").
          decelerationRate="fast"
          onMomentumScrollEnd={onScrollEnd}
        >
          {restaurants?.map((restaurant) => (
            <TouchableOpacity
              key={restaurant.id}
              style={styles.card}
              onPress={() =>
                router.push({
                  pathname: "/(root)/(private)/(modal)/(restaurant)/[id]",
                  params: { id: restaurant.id },
                })
              }
            >
              <Image source={restaurant.image!} style={styles.cardImage} />
              <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle} numberOfLines={1}>
                    {restaurant.name}
                  </Text>
                  {restaurant.tags.includes("Wolt+") && (
                    <View style={styles.woltBadge}>
                      <Text style={styles.woltBadgeText}>W+</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.cardDescription} numberOfLines={1}>
                  {restaurant.description}
                </Text>
                <View style={styles.cardFooter}>
                  <Ionicons name="bicycle-outline" size={14} color="#666" />
                  <Text style={styles.cardFooterText}>
                    {restaurant.deliveryFee === 0
                      ? "Free delivery"
                      : `${restaurant.deliveryFee.toFixed(2)} €`}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    position: "absolute",
    left: 16,
    right: 16,
    zIndex: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    width: 40,
    height: 40,
    backgroundColor: Colors.background,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0px 4px 2px -2px rgba(0, 0, 0, 0.1)",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  footerScroll: {
    position: "absolute",
    bottom: 30,
    left: 0,
    right: 0,
    paddingBottom: 20,
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 12,
    marginVertical: 16,
  },
  card: {
    width: 280,
    backgroundColor: "#fff",
    borderRadius: 16,
    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)",
    flexDirection: "row",
  },
  cardImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    margin: 10,
  },
  cardContent: {
    flex: 1,
    padding: 12,
    paddingLeft: 0,
    justifyContent: "center",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#000",
    flex: 1,
  },
  woltBadge: {
    backgroundColor: "#009de0",
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  woltBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#fff",
  },
  cardDescription: {
    fontSize: 13,
    color: "#666",
    marginBottom: 6,
  },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  cardFooterText: {
    fontSize: 12,
    color: "#666",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
});
