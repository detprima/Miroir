import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import GradientBackground from '@/src/components/layout/GradientBackground';
import MiroirLogo from '@/src/components/icons/MiroirLogo';

export default function WelcomeAuthScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <View style={styles.topSection}>
          <MiroirLogo size="medium" />
          <Text style={styles.title}>Create your account</Text>
          <Text style={styles.subtitle}>Start your journey to a healthier, more productive you.</Text>
        </View>

        <View style={[styles.bottomSheet, { paddingBottom: Math.max(insets.bottom + 40, 40) }]}>
          <TouchableOpacity style={styles.authButton}>
            <View style={styles.iconWrapper}>
              <Ionicons name="logo-google" size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.authButtonText}>Register with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.authButton}
            onPress={() => router.push('/auth/register')}
          >
            <View style={styles.iconWrapper}>
              <Ionicons name="mail-outline" size={20} color="#78B3FA" />
            </View>
            <Text style={styles.authButtonText}>Register with Email</Text>
          </TouchableOpacity>

          <View style={styles.termsContainer}>
            <Text style={styles.termsText}>
              By continuing, you agree to our{'\n'}
              <Text style={styles.linkText}>Terms of Service</Text> and{' '}
              <Text style={styles.linkText}>Privacy Policy</Text>
            </Text>
          </View>

          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/auth/login')}>
              <Text style={styles.footerLinkText}>Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topSection: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
    paddingHorizontal: 24,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 24,
    color: '#FFFFFF',
    marginTop: 24,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#94A3C8',
    textAlign: 'center',
  },
  bottomSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 40,
    flex: 1,
  },
  authButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A1931',
    borderRadius: 12,
    height: 56,
    marginBottom: 16,
    position: 'relative',
  },
  iconWrapper: {
    position: 'absolute',
    left: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  authButtonText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    color: '#FFFFFF',
  },
  termsContainer: {
    marginTop: 32,
    alignItems: 'center',
  },
  termsText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: '#5B6B8A',
    textAlign: 'center',
    lineHeight: 18,
  },
  linkText: {
    color: '#112240', // slightly darker text for links to blend better
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 'auto',
    paddingTop: 40,
  },
  footerText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#5B6B8A',
  },
  footerLinkText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: '#050811',
  },
});
