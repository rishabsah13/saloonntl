import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors } from '../theme/colors';

export default function SectionTitle({ children }: { children: React.ReactNode }) {
  return <Text style={styles.title}>{children}</Text>;
}

const styles = StyleSheet.create({
  title: {
    color: colors.textSoft,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
});