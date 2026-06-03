import React from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';
import Screen from "../components/Screen";
import AppHeader from "../components/AppHeader";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { radius } from "../theme/radius";
type Props = NativeStackScreenProps<RootStackParamList, 'Staff'>;
const STAFF = [
  {
    id: "st1",
    name: "Aarav",
    role: "Hair specialist",
    avatar:
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/85bb9db15413d19945c12fea53f83c08f169e050.jpg",
  },
  {
    id: "st2",
    name: "Meera",
    role: "Skin & spa",
    avatar:
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/33617e1182750fcb38910c3907612f71833e98ec.jpg",
  },
];

export default function StaffScreen({ navigation }: Props) {
  return (
    <Screen>
      <AppHeader
        title="Our team"
        subtitle="Aura Salon"
        onBack={() => navigation.goBack()}
      />
      <View style={styles.body}>
        <FlatList
          data={STAFF}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          contentContainerStyle={{ paddingBottom: spacing.xxl }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.role}>{item.role}</Text>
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
    width: "48%",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    marginBottom: spacing.md,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: radius.full,
    marginBottom: spacing.sm,
  },
  name: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
  },
  role: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
});
