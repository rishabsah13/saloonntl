import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../App";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { typography } from "../theme/typography";
import { radius } from "../theme/radius";
import { gallery } from "../data/mock";
import { Image } from "react-native";
import { reviews } from "../data/mock";
const QUICK_CATEGORIES = [
  { id: "hair", label: "Hair" },
  { id: "skin", label: "Skin" },
  { id: "nails", label: "Nails" },
  { id: "spa", label: "Spa" },
];

const POPULAR_SERVICES = [
  { id: "svc1", name: "Classic Haircut", price: "₹499", duration: "45 min" },
  { id: "svc2", name: "Beard Styling", price: "₹299", duration: "30 min" },
  { id: "svc3", name: "Detan Facial", price: "₹899", duration: "60 min" },
];

const HERO_IMAGE =
  'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/bf896be7f3b01dd98496b8dfa00555fcee76a224.jpg';
type Props = NativeStackScreenProps<RootStackParamList, "Home">;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [showAbout, setShowAbout] = React.useState(false);
  const handleQuickBook = (serviceId?: string) => {
    navigation.navigate("BookingFlow", { preselectedServiceId: serviceId });
  };
  const [selectedQuickCategory, setSelectedQuickCategory] =
    React.useState("Hair");
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Hero with background image */}
        <View style={styles.heroWrapper}>
          <ImageBackground
            source={{ uri: HERO_IMAGE }}
            style={styles.heroImage}
            imageStyle={styles.heroImageInner}
          >
            <View style={styles.heroOverlay} />

            <View style={styles.heroContent}>
              <View style={styles.heroTopRow}>
                {/* e.g. in hero top-right cluster */}
                <TouchableOpacity
                  style={styles.heroMiniPill}
                  onPress={() => setShowAbout(true)}
                >
                  <Text style={styles.heroSettingsText}>About</Text>
                </TouchableOpacity>
                <View>
                  <Text style={styles.heroSalon}>Aura Salon</Text>
                  <Text style={styles.heroGreeting}>Good evening, Rishab</Text>
                </View>
                <View style={styles.heroActionsMini}>
                  <TouchableOpacity
                    style={styles.heroMiniPill}
                    onPress={() => navigation.navigate("MyBookings")}
                  >
                    <Text style={styles.heroSettingsText}>Bookings</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.heroMiniPill}
                    onPress={() => navigation.navigate("Staff")}
                  >
                    <Text style={styles.heroSettingsText}>Team</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <Text style={styles.heroTitle}>
                Your next look,{" "}
                <Text style={styles.heroTitleAccent}>booked in 3 taps.</Text>
              </Text>

              <Text style={styles.heroSubtitle}>
                Choose your stylist, lock a slot, and skip the waiting area.
              </Text>

              <View style={styles.heroActionsRow}>
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={() => handleQuickBook()}
                >
                  <Text style={styles.primaryButtonText}>Book now</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={() => navigation.navigate("Services")}
                >
                  <Text style={styles.secondaryButtonText}>View services</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ImageBackground>
        </View>

        {/* Quick categories */}
        <View style={styles.body}>
          <Text style={styles.sectionTitle}>Quick categories</Text>
          <View style={styles.quickCategoryRow}>
            {QUICK_CATEGORIES.map((item) => {
              const isActive = item.label === selectedQuickCategory;
              return (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => {
                    setSelectedQuickCategory(item.label);
                    navigation.navigate("Services");
                  }}
                  style={styles.quickSegment}
                >
                  <Text
                    style={[
                      styles.quickSegmentLabel,
                      isActive && styles.quickSegmentLabelActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                  {isActive && <View style={styles.quickSegmentUnderline} />}
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Popular services */}
          <Text style={styles.sectionTitle}>Popular right now</Text>
          <FlatList
            data={POPULAR_SERVICES}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 24 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.serviceCard}
                onPress={() => handleQuickBook(item.id)}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.serviceName}>{item.name}</Text>
                  <Text style={styles.serviceMeta}>{item.duration}</Text>
                </View>
                <Text style={styles.servicePrice}>{item.price}</Text>
              </TouchableOpacity>
            )}
          />

          <Text style={styles.sectionTitle}>Our work</Text>
          <FlatList
            data={gallery}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.galleryRow}
            ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
            renderItem={({ item }) => (
              <View style={styles.galleryCard}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.galleryImage}
                />
                <View style={styles.galleryLabelBadge}>
                  <Text style={styles.galleryLabel}>{item.label}</Text>
                </View>
              </View>
            )}
          />

          <Text style={styles.sectionTitle}>What guests say</Text>
          <FlatList
            data={reviews}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.reviewRow}
            ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
            renderItem={({ item }) => (
              <View style={styles.reviewCard}>
                <Text style={styles.reviewName}>{item.name}</Text>
                <Text style={styles.reviewRating}>
                  ★ {item.rating.toFixed(1)}
                </Text>
                <Text numberOfLines={3} style={styles.reviewText}>
                  {item.text}
                </Text>
              </View>
            )}
          />

          {showAbout && (
            <View style={styles.aboutOverlay}>
              <View style={styles.aboutSheet}>
                <Text style={styles.aboutTitle}>About Aura Salon</Text>
                <Text style={styles.aboutText}>
                  Aura Salon is a demo booking app template for local salons. It
                  features online bookings, staff profiles, and visit history,
                  built with React Native, Expo and React Navigation.
                </Text>
                <Text style={styles.aboutText}>
                  This build is optimized as a reusable white‑label app you can
                  brand for multiple salons.
                </Text>
                <TouchableOpacity
                  style={styles.aboutClose}
                  onPress={() => setShowAbout(false)}
                >
                  <Text style={styles.aboutCloseText}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  heroWrapper: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  heroImage: {
    height: 230,
    borderRadius: 24,
    overflow: "hidden",
  },
  heroImageInner: {
    resizeMode: "cover",
    
  },
  heroOverlay: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: 'rgba(5, 7, 18, 0.72)',  // was 0.55
},
  heroContent: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: "space-between",
  },
  heroTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  heroSalon: {
    color: colors.textSoft,
    fontSize: 14,
    fontWeight: "500",
  },
  heroGreeting: {
    color: colors.text,
    fontSize: 13,
    marginTop: 2,
  },
  heroSettings: {
    backgroundColor: "rgba(15, 23, 42, 0.9)",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  heroSettingsText: {
    color: colors.textSoft,
    fontSize: 10,
    lineHeight: 12,
  },
  heroTitle: {
  color: colors.text,
  fontSize: typography.hero,
  fontWeight: '700',
  marginTop: spacing.sm,
  textShadowColor: 'rgba(0,0,0,0.7)',
  textShadowOffset: { width: 0, height: 2 },
  textShadowRadius: 8,
},
heroTitleAccent: {
  color: colors.primarySoft,
},
  heroSubtitle: {
    color: colors.textSoft,
    fontSize: typography.bodyLg,
    marginTop: 4,
  },
  heroActionsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: spacing.md,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 11,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.primary,
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    elevation: 6,
  },
  primaryButtonText: {
    color: "#0B1120",
    fontWeight: "700",
    fontSize: 15,
  },
  secondaryButton: {
    flex: 1,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(148, 163, 184, 0.7)",
    paddingVertical: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(15, 23, 42, 0.9)",
  },
  secondaryButtonText: {
    color: colors.textSoft,
    fontWeight: "500",
    fontSize: 14,
  },
  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: spacing.md,
  },
  sectionTitle: {
    color: colors.textSoft,
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: colors.chip,
  },
  categoryChipText: {
    color: colors.text,
    fontSize: 14,
  },
  serviceCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
    borderRadius: 18,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
  },
  serviceName: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "500",
  },
  serviceMeta: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  servicePrice: {
    color: colors.textSoft,
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 12,
  },
  heroActionsMini: {
    flexDirection: "row",
    gap: 6,
  },
  heroMiniPill: {
    backgroundColor: "rgba(15, 23, 42, 0.9)",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  aboutOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "rgba(15,23,42,0.85)",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  aboutSheet: {
    width: "100%",
    padding: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: colors.surfaceSoft,
    borderWidth: 1,
    borderColor: colors.border,
  },
  aboutTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
  },
  aboutText: {
    color: colors.textMuted,
    fontSize: 13,
    marginBottom: 6,
  },
  aboutClose: {
    marginTop: 14,
    alignSelf: "flex-end",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: "rgba(148,163,184,0.6)",
  },
  aboutCloseText: {
    color: colors.textSoft,
    fontSize: 13,
  },

  quickCategoryButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 999,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: "rgba(30, 64, 175, 0.3)",
  },
  quickCategoryButtonActive: {
    borderColor: colors.primary,
    backgroundColor: "rgba(236, 72, 153, 0.12)",
  },
  quickCategoryDotWrapper: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: colors.textMuted,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 6,
  },
  quickCategoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  quickCategoryLabel: {
    color: colors.textMuted,
    fontSize: 13,
  },
  quickCategoryLabelActive: {
    color: colors.textSoft,
    fontWeight: "600",
  },

  quickCategoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: 4,
    marginBottom: 8,
  },
  quickSegment: {
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 4,
  },
  quickSegmentLabel: {
    color: colors.textMuted,
    fontSize: 13,
  },
  quickSegmentLabelActive: {
    color: colors.textSoft,
    fontWeight: "600",
  },
  quickSegmentUnderline: {
    marginTop: 4,
    height: 2,
    width: "100%",
    backgroundColor: colors.primary,
    borderRadius: 999,
  },

  galleryRow: {
    paddingVertical: 8,
    paddingBottom: 16,
  },
  galleryCard: {
    width: 140,
    height: 160,
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  galleryImage: {
    width: "100%",
    height: "100%",
  },
  galleryLabelBadge: {
    position: "absolute",
    left: 8,
    bottom: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "rgba(15,23,42,0.8)",
  },
  galleryLabel: {
    color: colors.textSoft,
    fontSize: 11,
    fontWeight: "500",
  },

  reviewRow: {
    paddingVertical: 8,
    paddingBottom: 20,
  },
  reviewCard: {
    width: 220,
    padding: 14,
    borderRadius: 18,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  reviewName: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
  },
  reviewRating: {
    color: colors.primary,
    fontSize: 13,
    marginTop: 2,
    marginBottom: 6,
  },
  reviewText: {
    color: colors.textMuted,
    fontSize: 12,
  },
});

export default HomeScreen;
