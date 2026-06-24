import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import GradientBackground from '@/src/components/layout/GradientBackground';
import MiroirLogo from '@/src/components/icons/MiroirLogo';
import CustomButton from '@/src/components/ui/CustomButton';
import PaginationDots from '@/src/components/ui/PaginationDots';

export default function Onboarding1() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container}>
        <View style={styles.middle}>
          <MiroirLogo size="large" />
          <Text style={styles.title}>Track &amp; Understand</Text>
          <Text style={styles.description}>
            {'Every activity tells a story.\n\nMiroir helps you track your daily habits, routines, and productivity patterns to better understand yourself.'}
          </Text>
        </View>
        <View style={[styles.bottom, { paddingBottom: Math.max(insets.bottom + 16, 40) }]}>
          <View style={styles.dotsWrapper}>
            <PaginationDots total={4} active={0} />
          </View>
          <CustomButton title="Continue" variant="light" onPress={() => router.push('/(onboarding)/balance')} />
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
