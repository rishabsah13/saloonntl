import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';

type Props = {
  label: string;
  active?: boolean;
  onPress?: () => void;
};

export default function Pill({ label, active, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.pill, active && styles.activePill]}
    >
      <Text style={[styles.text, active && styles.activeText]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pill: {
  paddingHorizontal: 14,
  paddingVertical: 6,
  borderRadius: 999,
  backgroundColor: colors.chip,
  borderWidth: 1,
  borderColor: 'transparent',
  minHeight: 32,
},
  activePill: {
    backgroundColor: 'rgba(236, 72, 153, 0.15)',
    borderColor: 'rgba(244, 114, 182, 0.4)',
  },
  text: {
    color: colors.text,
    fontSize: 14,
  },
  activeText: {
    color: colors.primarySoft,
    fontWeight: '600',
  },
});