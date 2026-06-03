import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import AppHeader from "../components/AppHeader";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../App";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { radius } from "../theme/radius";
import { useBookings } from "../state/bookingStore";
type Props = NativeStackScreenProps<RootStackParamList, "MyBookings">;

const MOCK_BOOKINGS = [
  {
    id: "b1",
    service: "Classic Haircut",
    date: "Today",
    time: "12:00",
    status: "Upcoming",
  },
  {
    id: "b2",
    service: "Detan Facial",
    date: "Last Sat",
    time: "16:30",
    status: "Completed",
  },
];

export default function MyBookingsScreen({ navigation }: Props) {
  const { bookings } = useBookings();
  if (!bookings.length) {
  return (
    <Screen>
      <AppHeader
        title="My bookings"
        subtitle="Aura Salon"
        onBack={() => navigation.goBack()}
      />
      <View style={styles.body}>
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No bookings yet</Text>
          <Text style={styles.emptyText}>
            Book your first visit from the home screen and it will appear here.
          </Text>
        </View>
      </View>
    </Screen>
  );
}

  return (
    <Screen>
      <AppHeader
        title="My bookings"
        subtitle="Aura Salon"
        onBack={() => navigation.goBack()}
      />
      <View style={styles.body}>
        <FlatList
          data={bookings}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: spacing.xxl }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.row}>
                <View>
                  <Text style={styles.service}>{item.service}</Text>
                  <Text style={styles.meta}>
                    {item.date} • {item.time}
                  </Text>
                </View>
                <View
                  style={[
                    styles.statusPill,
                    item.status === "Upcoming" && styles.statusUpcoming,
                    item.status === "Completed" && styles.statusCompleted,
                  ]}
                >
                  <Text style={styles.statusText}>{item.status}</Text>
                </View>
              </View>
              {item.status === "Upcoming" ? null : (
                <Text style={styles.statusText}>
                  Tap to rebook this combo soon
                </Text>
              )}
              {item.status === "Completed" && (
                <Text style={styles.rateHint}>Tap to rate this visit</Text>
              )}
              
            </View>
          )}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 6,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  service: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "600",
  },
  meta: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  statusPill: {
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: colors.surfaceSoft,
  },
  statusUpcoming: {
    backgroundColor: "rgba(34, 197, 94, 0.15)",
  },
  statusCompleted: {
    backgroundColor: "rgba(148, 163, 184, 0.15)",
  },
  statusText: {
    color: colors.textSoft,
    fontSize: 11,
  },
  rateHint: {
    marginTop: spacing.sm,
    color: colors.textMuted,
    fontSize: 12,
  },
  emptyCard: {
  marginTop: 40,
  padding: 18,
  borderRadius: radius.lg,
  backgroundColor: colors.surface,
  borderWidth: 1,
  borderColor: colors.border,
},
emptyTitle: {
  color: colors.text,
  fontSize: 16,
  fontWeight: '600',
  marginBottom: 6,
},
emptyText: {
  color: colors.textMuted,
  fontSize: 13,
},
});
