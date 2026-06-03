import React, { useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../App";
import Screen from "../components/Screen";
import AppHeader from "../components/AppHeader";
import SectionTitle from "../components/SectionTitle";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { radius } from "../theme/radius";
import { categories, services } from "../data/mock";

type Props = NativeStackScreenProps<RootStackParamList, "Services">;

export default function ServicesScreen({ navigation }: Props) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredServices = useMemo(() => {
    if (selectedCategory === "All") return services;
    return services.filter((svc) => svc.category === selectedCategory);
  }, [selectedCategory]);

  const handleBook = (serviceId: string) => {
    navigation.navigate("BookingFlow", { preselectedServiceId: serviceId });
  };

  return (
    <Screen>
      <AppHeader
        title="Services"
        subtitle="Aura Salon"
        rightLabel="Team"
        onRightPress={() => navigation.navigate("Staff")}
        onBack={() => navigation.goBack()}
      />
      <View style={styles.body}>
        <SectionTitle>Categories</SectionTitle>

        <View style={styles.categoryRow}>
          {categories.map((cat) => {
            const isActive = cat === selectedCategory;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={styles.categorySegment}
              >
                <Text
                  style={[
                    styles.categorySegmentLabel,
                    isActive && styles.categorySegmentLabelActive,
                  ]}
                >
                  {cat}
                </Text>
                {isActive && <View style={styles.categorySegmentUnderline} />}
              </TouchableOpacity>
            );
          })}
        </View>

        <SectionTitle>
          {selectedCategory === "All"
            ? "All services"
            : `${selectedCategory} services`}
        </SectionTitle>

        <FlatList
          data={filteredServices}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardHeaderRow}>
                <View>
                  <Text style={styles.cardTitle}>{item.name}</Text>
                  <Text style={styles.cardMeta}>
                    {item.duration} • ₹{item.price}
                  </Text>
                </View>
                <Text style={styles.cardChip}>{item.category}</Text>
              </View>

              <Text style={styles.cardDescription}>{item.description}</Text>

              <View style={styles.cardActionsRow}>
                <TouchableOpacity onPress={() => handleBook(item.id)}>
                  <Text style={styles.secondaryAction}>Quick book</Text>
                </TouchableOpacity>
                <PrimaryButton
                  label="Book"
                  onPress={() => handleBook(item.id)}
                />
              </View>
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

  listContent: {
    paddingBottom: spacing.xxl + 40,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: spacing.xs,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "600",
  },
  cardMeta: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  cardChip: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: "600",
  },
  cardDescription: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
  },
  cardActionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.sm,
  },
  secondaryAction: {
    color: colors.textMuted,
    fontSize: 13,
  },

  categoryButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: "rgba(30, 64, 175, 0.3)",
  },
  categoryButtonActive: {
    borderColor: colors.primary,
    backgroundColor: "rgba(236, 72, 153, 0.12)",
  },
  categoryDotWrapper: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: colors.textMuted,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 6,
  },
  categoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  categoryLabel: {
    color: colors.textMuted,
    fontSize: 13,
  },
  categoryLabelActive: {
    color: colors.textSoft,
    fontWeight: "600",
  },

  categoryRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  paddingBottom: 4,
},
categorySegment: {
  alignItems: 'center',
  alignSelf: 'flex-start',
  paddingHorizontal: 4,
},
categorySegmentLabel: {
  color: colors.textMuted,
  fontSize: 13,
},
categorySegmentLabelActive: {
  color: colors.textSoft,
  fontWeight: '600',
},
categorySegmentUnderline: {
  marginTop: 4,
  height: 2,
  width: '100%',
  backgroundColor: colors.primary,
  borderRadius: 999,
},
});
