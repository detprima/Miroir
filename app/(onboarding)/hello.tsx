import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import GradientBackground from '@/src/components/layout/GradientBackground';
import MiroirLogo from '@/src/components/icons/MiroirLogo';
import CustomButton from '@/src/components/ui/CustomButton';
import PaginationDots from '@/src/components/ui/PaginationDots';

export default function Onboarding4() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.middle}>
          <MiroirLogo size="large" />
          <Text style={styles.title}>{"Hello, I'm your Miroir."}</Text>
          <Text style={styles.description}>
            {'As you log your activities, I gradually evolve into your Digital Twin.\n\nI reflect your habits, energy levels, and routines to help you stay balanced.\n\nThe more you share, the better I understand you.'}
          </Text>
        </View>
        <View style={[styles.bottom, { paddingBottom: Math.max(insets.bottom + 16, 40) }]}>
          <View style={styles.dotsWrapper}>
            <PaginationDots total={4} active={3} />
          </View>
          <CustomButton title="Get Started" variant="light" onPress={() => router.replace('/auth/welcome')} />
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: 64,
    left: 16,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  middle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 28,
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 48,
  },
  description: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    color: '#94A3C8',
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 22,
  },
  dotsWrapper: {
    marginBottom: 24,
    alignItems: 'center',
  },
  bottom: {
    paddingHorizontal: 24,
  },
});
