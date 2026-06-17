import { router } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import BottomNavigation from "../components/BottomNavigation";

import DisclaimerIcon from "../../assets/icons/disclaimer.svg";
import PrivacyIcon from "../../assets/icons/privacy.svg";
import TermsIcon from "../../assets/icons/terms.svg";

import {
  default as AboutIcon,
  default as ContactIcon,
  default as HelpIcon,
} from "../../assets/icons/about.svg";

import ChevronRightIcon from "../../assets/icons/arrow-right.svg";

export default function SettingsScreen() {
  const policyItems = [
    {
      title: "Privacy Policy",
      icon: PrivacyIcon,
      route: "/privacy-policy",
    },
    {
      title: "Terms and Conditions",
      icon: TermsIcon,
      route: "/terms-and-conditions",
    },
    {
      title: "Disclaimer",
      icon: DisclaimerIcon,
      route: "/disclaimer",
    },
  ];

  const supportItems = [
    {
      title: "About",
      icon: AboutIcon,
      route: "/about",
    },
    {
      title: "Help Center",
      icon: HelpIcon,
      route: "/faq",
    },
    {
      title: "Contact",
      icon: ContactIcon,
      route: "/contact",
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.push("/");
              }
            }}
            style={{
              position: "absolute",
              left: 0,
            }}
          >
            <Text
              style={{
                color: "#fff",
                fontSize: 28,
              }}
            >
              ←
            </Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Settings</Text>
        </View>

        {/* Policy Card */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Policy</Text>

          {policyItems.map((item) => {
            const Icon = item.icon;

            return (
              <TouchableOpacity
                key={item.title}
                style={styles.menuItem}
                onPress={() => router.push(item.route as any)}
              >
                <View style={styles.leftContent}>
                  <Icon width={24} height={24} stroke="#FFFFFF" fill="none" />

                  <Text style={styles.menuText}>{item.title}</Text>
                </View>

                <ChevronRightIcon
                  width={18}
                  height={18}
                  stroke="#FFFFFF"
                  fill="none"
                />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Support Card */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Support</Text>

          {supportItems.map((item) => {
            const Icon = item.icon;

            return (
              <TouchableOpacity
                key={item.title}
                style={styles.menuItem}
                onPress={() => router.push(item.route as any)}
              >
                <View style={styles.leftContent}>
                  <Icon width={24} height={24} stroke="#FFFFFF" fill="none" />

                  <Text style={styles.menuText}>{item.title}</Text>
                </View>

                <ChevronRightIcon
                  width={18}
                  height={18}
                  stroke="#FFFFFF"
                  fill="none"
                />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* App Info Card */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>App info</Text>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>App Version</Text>
            <Text style={styles.infoValue}>1.0.1</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Build Number</Text>
            <Text style={styles.infoValue}>16066e1</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Developer</Text>
            <Text style={styles.infoValue}>Elite.io</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Platform</Text>
            <Text style={styles.infoValue}>Android</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Data Provider</Text>
            <Text style={styles.infoValue}>Finnhub & Twelve Data</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Last Updated</Text>
            <Text style={styles.infoValue}>June 2026</Text>
          </View>
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>

      <BottomNavigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1E1E1E",
  },

  content: {
    paddingTop: 30,
    paddingHorizontal: 20,
  },

  header: {
    alignItems: "center",
    marginBottom: 30,
  },

  backButton: {
    position: "absolute",
    left: 0,
  },

  backArrow: {
    color: "#FFFFFF",
    fontSize: 28,
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
  },

  card: {
    padding: 20,
    marginBottom: 24,
    borderRadius: 20,
    backgroundColor: "rgba(38,38,38,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },

  sectionTitle: {
    color: "#CFCFCF",
    fontSize: 16,
    marginBottom: 12,
  },

  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
  },

  leftContent: {
    flexDirection: "row",
    alignItems: "center",
  },

  menuText: {
    color: "#FFFFFF",
    fontSize: 18,
    marginLeft: 14,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
  },

  infoLabel: {
    color: "#FFFFFF",
    fontSize: 16,
  },

  infoValue: {
    color: "#A8A8A8",
    fontSize: 16,
  },
});
