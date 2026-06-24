import GradientBackground from "@/src/components/layout/GradientBackground";
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Initializing() {
  const router = useRouter();
  const spinValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const spinAnim = Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 1500,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );

    spinAnim.start();

    const timeout = setTimeout(() => {
      router.replace("/");
    }, 3000);

    return () => {
      spinAnim.stop();
      clearTimeout(timeout);
    };
  }, [spinValue, router]);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Animated.Image
            source={require("../../assets/images/icon-spinner.png")}
            style={[styles.spinner, { transform: [{ rotate: spin }] }]}
          />

          <Text style={styles.title}>Initializing Your Twin...</Text>
          <Text style={styles.subtitle}>
            {"Preparing your personalized\nexperience."}
          </Text>
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  spinner: {
    width: 156,
    height: 156,
    resizeMode: "contain",
  },
  title: {
    fontFamily: "Inter_700Bold",
    fontSize: 24,
    color: "#FFFFFF",
    textAlign: "center",
    marginTop: 32,
  },
  subtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 15,
    color: "#94A3C8",
    textAlign: "center",
    marginTop: 12,
  },
});
