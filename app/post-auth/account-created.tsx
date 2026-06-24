import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import GradientBackground from '@/src/components/layout/GradientBackground';
import SuccessIcon from '@/src/components/icons/SuccessIcon';
import PaginationDots from '@/src/components/ui/PaginationDots';
import CustomButton from '@/src/components/ui/CustomButton';

export default function AccountCreatedScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centeredContent}>
          <SuccessIcon size={120} />
          <Text style={styles.title}>
            {'Your account has been\nsuccessfully created!'}
          </Text>
          <Text style={styles.subtitle}>
            {'Welcome to Miroir!\nLet\'s start your wellbeing and\nbalance journey.'}
          </Text>
        </View>
        <View style={[styles.buttonContainer, { paddingBottom: Math.max(insets.bottom + 16, 40) }]}>
          <View style={styles.dotsContainer}>
            <PaginationDots total={3} active={0} />
          </View>
          <CustomButton
            title="Continue"
            variant="light"
            onPress={() => router.replace('/notification-prompt')}
          />
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  centeredContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 24,
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 32,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    color: '#94A3C8',
    textAlign: 'center',
    marginTop: 12,
  },
  dotsContainer: {
    marginBottom: 32,
    alignItems: 'center',
  },
  buttonContainer: {
    paddingHorizontal: 24,
  },
});
