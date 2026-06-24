import React from "react";
import { StyleSheet, Text, View, Image } from "react-native";
import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';

interface MiroirLogoProps {
  size?: "small" | "medium" | "large";
  showText?: boolean;
}

export default function MiroirLogo({
  size = "medium",
  showText = true,
}: MiroirLogoProps) {
  let iconSize = 68;
  let textSize = 44;

  if (size === "small") {
    iconSize = 40;
    textSize = 28;
  } else if (size === "large") {
    iconSize = 100;
    textSize = 64;
  }

  return (
    <View style={styles.container}>
      <Image 
        source={require('../../../assets/images/logo-miroir.png')} 
        style={{ width: iconSize, height: iconSize, resizeMode: 'contain' }} 
      />
      {showText && (
        <MaskedView
          maskElement={<Text style={[styles.text, { fontSize: textSize }]}>Miroir</Text>}
        >
          <LinearGradient
            colors={['#3B5AF1', '#41BBFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={[styles.text, { fontSize: textSize, opacity: 0 }]}>Miroir</Text>
          </LinearGradient>
        </MaskedView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  text: {
    fontFamily: "Inter_700Bold",
  },
});
