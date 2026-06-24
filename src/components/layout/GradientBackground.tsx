import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface GradientBackgroundProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  colors?: readonly [string, string, ...string[]];
  locations?: readonly number[] | null;
  start?: { x: number; y: number };
  end?: { x: number; y: number };
}

export default function GradientBackground({
  children,
  style,
  colors = [
    '#03182A', '#03182A', '#0F2167', '#20256D', '#2526CC', 
    '#2225C0', '#1F25B3', '#1C24A6', '#1A2399', '#3B4FAE', 
    '#5C7AC3', '#7EA6D7', '#7EA6D7'
  ],
  locations = [
    0, 0.37, 0.59, 0.65, 0.72, 
    0.75, 0.77, 0.79, 0.82, 0.88, 
    0.92, 0.96, 1
  ],
  start = { x: 1, y: 0 },
  end = { x: 0, y: 1 },
}: GradientBackgroundProps) {
  return (
    <LinearGradient colors={colors} locations={locations} start={start} end={end} style={[styles.container, style]}>
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

