import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import GradientBackground from '@/src/components/layout/GradientBackground';
import NotificationBellIcon from '@/src/components/icons/NotificationBellIcon';
import CustomButton from '@/src/components/ui/CustomButton';
import PaginationDots from '@/src/components/ui/PaginationDots';

export default function NotificationPrompt() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleNavigate = () => {
    router.replace('/post-auth/notification-settings');
  };

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <NotificationBellIcon size={120} />
          <Text style={styles.title}>Allow Notifications</Text>
          <Text style={styles.subtitle}>
            {'Turn on notifications to get activity\nmilestones and important insights.'}
          </Text>
        </View>
        <View style={[styles.buttonArea, { paddingBottom: Math.max(insets.bottom + 16, 40) }]}>
          <View style={styles.dotsContainer}>
            <PaginationDots total={3} active={2} />
          </View>
          <CustomButton title="Allow" variant="light" onPress={handleNavigate} />
          <TouchableOpacity onPress={handleNavigate} style={styles.skipButton}>
            <Text style={styles.skipText}>Skip for now</Text>
          </TouchableOpacity>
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
    marginBottom: 24,
    alignItems: 'center',
  },
  buttonArea: {
    width: '100%',
    paddingHorizontal: 24,
  },
  skipButton: {
    alignSelf: 'center',
    marginTop: 16,
  },
  skipText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    color: '#5B6B8A',
    textAlign: 'center',
  },
});
