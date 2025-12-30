import AppleAuthButton from "@/components/buttons/auth/AppleAuthButton";
import GoogleAuthButton from "@/components/buttons/auth/GoogleAuthButton";
import SmoothInfiniteScroll from "@/components/SmoothInfiniteScroll";
import { Fonts } from "@/constants/theme";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import {
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

export default function Index() {
  return (
    <View className="bg-white flex-1">
      <View className="flex-[0.8] flex-row justify-center items-center gap-2.5">
        <View>
          <SmoothInfiniteScroll scrollDirection="down" iconSet="set1" />
        </View>
        <View>
          <SmoothInfiniteScroll scrollDirection="up" iconSet="set2" />
        </View>
        <View>
          <SmoothInfiniteScroll scrollDirection="down" iconSet="set3" />
        </View>
        <LinearGradient
          colors={["transparent", "#fff"]}
          style={{
            position: "absolute",
            width: "100%",
            height: 200,
            left: 0,
            bottom: 0,
          }}
        />
      </View>
      <View className="justify-center items-center flex-1 pt-0 p-5">
        <Image
          source={require("@/assets/images/wolt-logo.png")}
          resizeMode="contain"
          className="size-25"
        />
        <Animated.Text entering={FadeInDown} style={styles.tagline}>
          Almost everything delivered
        </Animated.Text>
        <View className="my-5 gap-2 w-full">
          <Animated.View entering={FadeInDown.delay(100)}>
            <AppleAuthButton />
          </Animated.View>
          <Animated.View entering={FadeInDown.delay(200)}>
            <GoogleAuthButton />
          </Animated.View>
          <Animated.View entering={FadeInDown.delay(300)}>
            <Link href="/(root)/(auth)/other-options" asChild>
              <TouchableOpacity style={styles.otherButton}>
                <Text className="text-xl font-medium">Other options</Text>
              </TouchableOpacity>
            </Link>
          </Animated.View>
        </View>
        <Animated.View
          entering={FadeInDown.delay(400)}
          style={{ marginTop: 20 }}
        >
          <Text className="text-center leading-5 text-gray-400">
            Please visit{" "}
            <Text
              className="underline text-primary capitalize px-1"
              onPress={() =>
                Linking.openURL("https://my-portfolio-chi-ten-74.vercel.app/")
              }
            >
              Wolt Privacy Statement
            </Text>{" "}
            to learn about personal data processing at Wolt
          </Text>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tagline: {
    textAlign: "center",
    fontFamily: Fonts.brandBold,
    fontSize: 32,
    lineHeight: 36,
    marginVertical: 10,
  },
  otherButton: {
    backgroundColor: "#f0f0f0",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 17,
    borderRadius: 12,
    gap: 4,
  },
});
