import React from "react";
import { Image, StyleSheet, View } from "react-native";

interface NotificationBellIconProps {
  size?: number;
}

export default function NotificationBellIcon({
  size = 120,
}: NotificationBellIconProps) {
  const iconSize = size * 2.0;

  return (
    <View style={styles.wrapper}>
      <Image
        source={require("../../../assets/images/icon-bell.png")}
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
