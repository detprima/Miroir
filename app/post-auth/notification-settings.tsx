import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import AuthScreenLayout from '@/src/components/layout/AuthScreenLayout';
import CustomButton from '@/src/components/ui/CustomButton';
import CheckboxItem from '@/src/components/ui/CheckboxItem';
import ToggleSwitch from '@/src/components/ui/ToggleSwitch';

export default function NotificationSettingsScreen() {
  const router = useRouter();
  const [allowNotifications, setAllowNotifications] = useState(false);
  const [burnoutAlert, setBurnoutAlert] = useState(false);
  const [stressAlert, setStressAlert] = useState(false);
  const [weeklySummary, setWeeklySummary] = useState(false);

  return (
    <AuthScreenLayout
      title="Enable Notifications"
      subtitle="Stay updated about changes in your wellbeing & daily activities."
    >
      <View style={styles.contentWrapper}>
        <View style={styles.borderedCard}>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Allow Notifications</Text>
            <ToggleSwitch
              value={allowNotifications}
              onToggle={() => setAllowNotifications(!allowNotifications)}
            />
          </View>
          <View style={styles.divider} />
          <Text style={styles.preferencesHeader}>Notifications Preferences</Text>
          <CheckboxItem
            label="Burnout Risk Alert"
            description="Receive alerts when Stress Indicators increase"
            checked={burnoutAlert}
            onToggle={() => setBurnoutAlert(!burnoutAlert)}
            disabled={!allowNotifications}
          />
          <CheckboxItem
            label="Stress Alert"
            description="Monitor your emotional stress levels"
            checked={stressAlert}
            onToggle={() => setStressAlert(!stressAlert)}
            disabled={!allowNotifications}
          />
          <CheckboxItem
            label="Weekly Summary"
            description="Get a summary of your wellbeing trends"
            checked={weeklySummary}
            onToggle={() => setWeeklySummary(!weeklySummary)}
            disabled={!allowNotifications}
          />
        </View>

        <View>
          <CustomButton
            title="Continue"
            variant="primary"
            onPress={() => router.replace('/(onboarding)/initializing')}
            style={styles.continueButton}
          />
          <TouchableOpacity style={styles.skipContainer} onPress={() => router.replace('/(onboarding)/initializing')}>
            <Text style={styles.skipText}>Skip for now</Text>
          </TouchableOpacity>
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
  borderedCard: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 16,
    color: '#111827',
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 16,
  },
  preferencesHeader: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: '#5B6B8A',
    marginBottom: 16,
  },
  continueButton: {
    marginTop: 24,
  },
  skipContainer: {
    alignItems: 'center',
    marginTop: 16,
  },
  skipText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    color: '#5B6B8A',
  },
});
