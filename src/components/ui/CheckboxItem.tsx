import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface CheckboxItemProps {
  checked: boolean;
  onToggle: () => void;
  label: string;
  description: string;
  disabled?: boolean;
}

export default function CheckboxItem({ checked, onToggle, label, description, disabled }: CheckboxItemProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onToggle}
      disabled={disabled}
      style={[styles.container, disabled && styles.disabled]}
    >
      <View style={[styles.checkbox, checked ? styles.checked : styles.unchecked]}>
        {checked && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 12,
  },
  disabled: {
    opacity: 0.4,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  unchecked: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#F7FAFC',
  },
  checked: {
    backgroundColor: '#050811',
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    color: '#111827',
  },
  description: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: '#5B6B8A',
    marginTop: 2,
  },
});
