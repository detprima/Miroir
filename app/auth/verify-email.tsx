import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import AuthScreenLayout from '@/src/components/layout/AuthScreenLayout';
import OTPInput from '@/src/components/ui/OTPInput';
import CustomButton from '@/src/components/ui/CustomButton';
import { useCountdown } from '@/src/hooks/useCountdown';

export default function VerifyEmailScreen() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const { formatted } = useCountdown(45);

  return (
    <AuthScreenLayout
      title="Verify Your Email"
      subtitle="We've sent a 6-digit code to your email"
      showLogo
      showBack
    >
      <View style={styles.contentWrapper}>
        <View>
          <View style={styles.otpContainer}>
            <OTPInput code={code} setCode={setCode} />
          </View>

          <Text style={styles.resendText}>Didn't receive the code?</Text>
          <Text style={styles.timerText}>Resend in {formatted}</Text>
        </View>

        <View style={styles.buttonContainer}>
          <CustomButton
            title="Verify"
            variant="primary"
            onPress={() => router.replace('/post-auth/account-created')}
          />
        </View>
      </View>
    </AuthScreenLayout>
  );
}

const styles = StyleSheet.create({
  contentWrapper: {
    flex: 1,
    justifyContent: 'space-between',
  },
  otpContainer: {
    marginTop: 24,
    alignItems: 'center',
  },
  resendText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#5B6B8A',
    textAlign: 'center',
    marginTop: 24,
  },
  timerText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: '#050811',
    textAlign: 'center',
    marginTop: 8,
  },
  buttonContainer: {
    marginTop: 32,
  },
});
