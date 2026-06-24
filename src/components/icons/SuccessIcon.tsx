import React from "react";
import { Image, StyleSheet, View } from "react-native";

interface SuccessIconProps {
  size?: number;
}

export default function SuccessIcon({ size = 120 }: SuccessIconProps) {
  const iconSize = size * 2.0;

  return (
    <View style={styles.wrapper}>
      <Image
        source={require("../../../assets/images/icon-check.png")}
        style={{ width: iconSize, height: iconSize, resizeMode: "contain" }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
});
