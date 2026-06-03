import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../theme/colors';

type Props = {
  title: string;
  subtitle?: string;
  rightLabel?: string;
  onRightPress?: () => void;
  onBack?: () => void;
};


export default function AppHeader({
  title,
  subtitle,
  rightLabel,
  onRightPress,
  onBack,
}: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.leftRow}>
        {onBack && (
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backText}>{'<'}</Text>
          </TouchableOpacity>
        )}
        <View>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          <Text style={styles.title}>{title}</Text>
        </View>
      </View>

      {rightLabel ? (
        <TouchableOpacity style={styles.chip} onPress={onRightPress}>
          <Text style={styles.chipText}>{rightLabel}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 14,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '700',
    marginTop: 2,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: 'rgba(156, 163, 175, 0.15)',
  },
  chipText: {
    color: colors.textSoft,
    fontSize: 13,
  },
  leftRow: {
  flexDirection: 'row',
  alignItems: 'center',
},
backButton: {
  width: 28,
  height: 28,
  borderRadius: 999,
  borderWidth: 1,
  borderColor: 'rgba(148,163,184,0.4)',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: 10,
},
backText: {
  color: colors.textSoft,
  fontSize: 16,
  fontWeight: '600',
},
});