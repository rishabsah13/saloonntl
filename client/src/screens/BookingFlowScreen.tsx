import React, { useMemo, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../App";
import Screen from "../components/Screen";
import AppHeader from "../components/AppHeader";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { radius } from "../theme/radius";
import { services } from "../data/mock";
import { useBookings } from "../state/bookingStore";
import { Image } from "react-native";
const SLOTS = ["11:00", "11:30", "12:00", "12:30", "01:00", "01:30"];

type Props = NativeStackScreenProps<RootStackParamList, "BookingFlow">;

export default function BookingFlowScreen({ navigation, route }: Props) {
  const { addBooking } = useBookings();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    route.params?.preselectedServiceId ?? null,
  );
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const selectedService = useMemo(
    () => services.find((s) => s.id === selectedServiceId) ?? services[0],
    [selectedServiceId],
  );

  const goNext = () => {
    if (step === 1) setStep(2);
    else if (step === 2) setStep(3);
    else {
      const time = selectedSlot ?? "11:00";
      const now = new Date();
      addBooking({
        id: `${now.getTime()}`,
        service: selectedService.name,
        date: "Today",
        time,
        status: "Upcoming",
      });
      navigation.navigate("MyBookings");
    }
  };

  return (
    <Screen>
      <AppHeader
        title="New booking"
        subtitle="Aura Salon"
        onBack={() => navigation.goBack()}
      />

      <View style={styles.overlay}>
        <View style={styles.sheet}>
          {/* Step indicator */}
          <View style={styles.stepRow}>
            <StepPill label="Service" active={step === 1} done={step > 1} />
            <StepPill label="Slot" active={step === 2} done={step > 2} />
            <StepPill label="Confirm" active={step === 3} done={false} />
          </View>

          {step === 1 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Choose a service</Text>
              <FlatList
                data={services}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: spacing.md }}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[
                      styles.serviceRow,
                      item.id === selectedService.id && styles.serviceRowActive,
                    ]}
                    onPress={() => setSelectedServiceId(item.id)}
                  >
                    <Image
                      source={{ uri: item.image }}
                      style={styles.serviceThumb}
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.serviceName}>{item.name}</Text>
                      <Text style={styles.serviceMeta}>
                        {item.duration} • ₹{item.price}
                      </Text>
                    </View>
                  </TouchableOpacity>
                )}
              />
            </View>
          )}

          {step === 2 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Pick a time today</Text>
              <FlatList
                data={SLOTS}
                keyExtractor={(item) => item}
                numColumns={3}
                columnWrapperStyle={{ justifyContent: "space-between" }}
                contentContainerStyle={{ paddingBottom: spacing.md }}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[
                      styles.slotPill,
                      item === selectedSlot && styles.slotPillActive,
                    ]}
                    onPress={() => setSelectedSlot(item)}
                  >
                    <Text
                      style={[
                        styles.slotText,
                        item === selectedSlot && styles.slotTextActive,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          )}

          {step === 3 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Review & confirm</Text>
              <View style={styles.summaryCard}>
                <View style={styles.summaryRow}>
                  <Image
                    source={{ uri: selectedService.image }}
                    style={styles.summaryThumb}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.summaryTitle}>
                      {selectedService.name}
                    </Text>
                    <Text style={styles.summaryMeta}>
                      {selectedService.duration} • ₹{selectedService.price}
                    </Text>
                    <Text style={styles.summaryMeta}>
                      Today • {selectedSlot ?? "11:00"}
                    </Text>
                  </View>
                </View>
              </View>

              <Text style={styles.summaryHint}>
                This is a mock booking for your portfolio demo. In production
                you’d sync availability from your backend.
              </Text>
            </View>
          )}

          <View style={styles.footer}>
            <PrimaryButton
              label={step === 3 ? "Confirm booking" : "Next"}
              onPress={goNext}
            />
          </View>
        </View>
      </View>
    </Screen>
  );
}

type StepPillProps = {
  label: string;
  active?: boolean;
  done?: boolean;
};

function StepPill({ label, active, done }: StepPillProps) {
  return (
    <View
      style={[
        styles.stepPill,
        active && styles.stepPillActive,
        done && styles.stepPillDone,
      ]}
    >
      <Text
        style={[
          styles.stepPillText,
          active && styles.stepPillTextActive,
          done && styles.stepPillTextDone,
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 12,
    paddingBottom: 16,
  },
  sheet: {
    backgroundColor: colors.surfaceSoft,
    borderRadius: 28,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  stepRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  stepPill: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: "#020617",
    alignItems: "center",
    justifyContent: "center",
  },
  stepPillActive: {
    backgroundColor: "rgba(236, 72, 153, 0.18)",
  },
  stepPillDone: {
    backgroundColor: "rgba(34, 197, 94, 0.2)",
  },
  stepPillText: {
    color: colors.textMuted,
    fontSize: 12,
  },
  stepPillTextActive: {
    color: colors.textSoft,
    fontWeight: "600",
  },
  stepPillTextDone: {
    color: "#4ade80",
    fontWeight: "600",
  },
  section: {
    marginTop: spacing.sm,
  },
  sectionTitle: {
    color: colors.textSoft,
    fontSize: 15,
    fontWeight: "600",
    marginBottom: spacing.sm,
  },
  serviceRow: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: "transparent",
    marginBottom: 6,
  },
  serviceRowActive: {
    borderColor: "rgba(236, 72, 153, 0.5)",
    backgroundColor: "rgba(15,23,42,0.95)",
  },
  serviceName: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "500",
  },
  serviceMeta: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  slotPill: {
    flex: 1,
    marginBottom: 8,
    marginHorizontal: 3,
    borderRadius: radius.full,
    paddingVertical: 8,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  slotPillActive: {
    backgroundColor: colors.primary,
  },
  slotText: {
    color: colors.textSoft,
    fontSize: 13,
  },
  slotTextActive: {
    color: "#0f172a",
    fontWeight: "600",
  },
  summaryCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  summaryTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "600",
  },
  summaryMeta: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  summaryHint: {
    color: colors.textMuted,
    fontSize: 11,
  },
  footer: {
    marginTop: spacing.md,
  },
  serviceThumb: {
    width: 44,
    height: 44,
    borderRadius: 12,
    marginRight: 10,
  },
  summaryRow: {
  flexDirection: 'row',
  alignItems: 'center',
},
summaryThumb: {
  width: 48,
  height: 48,
  borderRadius: 14,
  marginRight: 12,
},
});
