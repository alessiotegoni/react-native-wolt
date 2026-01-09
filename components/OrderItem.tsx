import { Colors } from "@/constants/theme";
import { CartItem, useCartStore } from "@/hooks/use-cartstore";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useRef } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import ReanimatedSwipeable, {
  SwipeableMethods,
} from "react-native-gesture-handler/ReanimatedSwipeable";
import Animated, {
  Easing,
  SharedValue,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

/**
 * SPIEGAZIONE CONCETTI CHIAVE (Worklets & Reanimated):
 *
 * 1. UI Thread vs JS Thread:
 *    - JS Thread: È dove gira il codice JavaScript standard (React, logica di business, chiamate API). Se questo thread è occupato, l'app "lagga".
 *    - UI Thread: È un thread separato dedicato al rendering e alle animazioni a 60/120fps.
 *
 * 2. Reanimated & Worklets:
 *    La libreria Reanimated usa piccoli pezzi di codice chiamati "Worklets" che girano direttamente sul UI Thread.
 *    Questo permette animazioni fluidissime anche se il JS Thread è bloccato.
 *
 * 3. scheduleOnRN (o runOnJS):
 *    Poiché i Worklets girano sul UI Thread, non possono accedere direttamente alle funzioni o allo stato del mondo JS (come Zustand o API).
 *    `scheduleOnRN` serve proprio a questo: permette a un Worklet (che sta girando sul UI Thread) di "spedire" un comando
 *    al JS Thread per eseguire una funzione JavaScript (es. `removeItem` o `Haptics.impactAsync`).
 *
 * 4. withTiming:
 *    È una funzione di Reanimated che calcola i valori intermedi di un'animazione nel tempo.
 *    Tu gli dai un valore finale e una durata, e lui cambia il valore progressivamente (sul UI Thread) per creare l'effetto visivo.
 */

interface OrderItemProps {
  item: CartItem;
}

export default function OrderItem({ item }: OrderItemProps) {
  const reanimatedRef = useRef<SwipeableMethods>(null);
  const heightAnim = useSharedValue(90);
  const opacityAnim = useSharedValue(1);

  const { removeItem } = useCartStore();

  const animatedStyle = useAnimatedStyle(() => ({
    height: heightAnim.value,
    opacity: opacityAnim.value,
  }));

  // Questa funzione viene chiamata quando l'utente scorre abbastanza da attivare l'azione (swipe completo)
  function onSwipeableWillOpen() {
    // Riduciamo l'altezza dell'elemento a 0 con un'animazione fluida (300ms)
    heightAnim.value = withTiming(0, { duration: 300, easing: Easing.ease });

    // Riduciamo l'opacità a 0 per far svanire l'elemento
    opacityAnim.value = withTiming(
      0,
      {
        duration: 300,
        easing: Easing.inOut(Easing.ease),
      },
      () => {
        // Una volta finita l'animazione, rimuoviamo effettivamente l'item dallo store.
        // `scheduleOnRN` è necessario perché questa callback viene eseguita nel thread UI (Worklet),
        // mentre `removeItem` è una funzione JS che modifica lo stato Zustand/React (JS Thread).
        scheduleOnRN(removeItem, item.dish.id);
      }
    );
  }

  return (
    <Animated.View style={animatedStyle}>
      <ReanimatedSwipeable
        ref={reanimatedRef}
        friction={2}
        rightThreshold={40}
        onSwipeableWillOpen={onSwipeableWillOpen}
        renderRightActions={RightAction}
        enableTrackpadTwoFingerGesture
      >
        <View>
          <View style={styles.orderItem}>
            <View style={styles.quantityControl}>
              <Text style={styles.quantityText}>{item.quantity}</Text>
            </View>
            <View style={styles.itemDetails}>
              <Text style={styles.itemName}>{item.dish.name}</Text>
              <Text style={styles.itemMeta}>
                {item.quantity} x {(item.dish.price * item.quantity).toFixed(2)}
              </Text>
            </View>

            <Image source={item.dish.image!} style={styles.itemImage} />
          </View>
        </View>
      </ReanimatedSwipeable>
    </Animated.View>
  );
}

const THRESHOLD = 50;

function RightAction(prog: SharedValue<number>, drag: SharedValue<number>) {
  const hasReachedThresholdUp = useSharedValue(false);
  const hasReachedThresholdDown = useSharedValue(false);

  // `useAnimatedReaction` monitora un valore condiviso (SharedValue) ed esegue una logica quando cambia.
  // Qui ascoltiamo `drag.value` per attivare il feedback aptico quando superiamo la soglia.
  useAnimatedReaction(
    () => drag.value,
    (dragValue) => {
      // Se trasciniamo oltre la soglia (THRESHOLD) e non abbiamo ancora vibrato
      if (Math.abs(dragValue) > THRESHOLD && !hasReachedThresholdUp.value) {
        // Chiamiamo l'haptic feedback. `scheduleOnRN` sposta l'esecuzione sul thread JS
        // perché `Haptics.impactAsync` è una funzione asincrona nativa/JS.
        scheduleOnRN(Haptics.impactAsync, Haptics.ImpactFeedbackStyle.Medium);
        hasReachedThresholdUp.value = true;
        hasReachedThresholdDown.value = false;
        return;
      }

      // Se torniamo indietro sotto la soglia
      if (Math.abs(dragValue) < THRESHOLD && !hasReachedThresholdDown.value) {
        scheduleOnRN(Haptics.impactAsync, Haptics.ImpactFeedbackStyle.Medium);
        hasReachedThresholdUp.value = false;
        hasReachedThresholdDown.value = true;
        return;
      }
    }
  );

  const iconStyle = useAnimatedStyle(() => {
    const translateX = drag.value > -THRESHOLD ? drag.value + THRESHOLD : 0;

    return { transform: [{ translateX }] };
  });

  return (
    <Animated.View style={styles.rightActionContainer}>
      <Animated.View style={[styles.rightActionIcon, iconStyle]}>
        <Ionicons name="trash" color="#fff" size={24} />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  orderItem: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    backgroundColor: "#fff",
  },
  quantityControl: {
    width: 40,
    height: 40,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  quantityText: {
    fontSize: 16,
    fontWeight: 600,
  },
  itemImage: {
    width: 64,
    height: 64,
    borderRadius: 8,
  },
  itemDetails: {
    flex: 1,
    gap: 4,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 600,
  },
  itemMeta: {
    fontSize: 13,
    color: Colors.muted,
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: 600,
    color: Colors.secondary,
  },
  rightActionContainer: {
    backgroundColor: "#ff3b30",
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-end",
  },
  rightActionIcon: {
    width: 50,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
});
