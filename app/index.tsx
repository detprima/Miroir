import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import GradientBackground from '@/src/components/layout/GradientBackground';
import MiroirLogo from '@/src/components/icons/MiroirLogo';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => {
      router.replace('/(onboarding)/track');
    }, 2500);

    return () => clearTimeout(timeout);
  }, [router]);

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <MiroirLogo size="large" />
          <Text style={styles.tagline}>Understand. Balance. Thrive.</Text>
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  tagline: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#94A3C8',
    letterSpacing: 2,
    marginTop: 12,
  },
});
