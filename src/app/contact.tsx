import { router } from "expo-router";
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import BottomNavigation from "../components/BottomNavigation";

import InstagramIcon from "../../assets/icons/instagram.svg";
import LinkedinIcon from "../../assets/icons/linkedin.svg";
import ContactIcon from "../../assets/icons/mail.svg";
import XIcon from "../../assets/icons/x.svg";

export default function ContactScreen() {
  const openEmail = () => {
    Linking.openURL("mailto:info@elite.io");
  };

  const openInstagram = () => {
    Linking.openURL("https://instagram.com/elite.io");
  };

  const openX = () => {
    Linking.openURL("https://x.com/elite.io");
  };

  const openLinkedIn = () => {
    Linking.openURL("https://linkedin.com/elite.io");
  };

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

          <Text style={styles.headerTitle}>Contact</Text>
        </View>

        {/* Description */}
        <Text style={styles.description}>
          You can get in touch through the platforms below. Our team will reach
          out to you as soon as possible.
        </Text>

        {/* Customer Support */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Customer Support</Text>

          <TouchableOpacity style={styles.contactRow} onPress={openEmail}>
            <View style={styles.iconContainer}>
              <ContactIcon
                width={34}
                height={34}
                stroke="#FFFFFF"
                fill="none"
              />
            </View>

            <View style={styles.contactContent}>
              <Text style={styles.contactLabel}>Email Address</Text>

              <Text style={styles.contactValue}>info@elite.io</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Social Media */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Social Media</Text>

          <TouchableOpacity style={styles.socialRow} onPress={openInstagram}>
            <InstagramIcon
              width={34}
              height={34}
              stroke="#FFFFFF"
              fill="none"
            />

            <View style={styles.socialContent}>
              <Text style={styles.contactLabel}>Instagram</Text>

              <Text style={styles.contactValue}>@elite.io</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialRow} onPress={openX}>
            <XIcon width={34} height={34} stroke="#FFFFFF" fill="none" />

            <View style={styles.socialContent}>
              <Text style={styles.contactLabel}>X</Text>

              <Text style={styles.contactValue}>@elite.io</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialRow} onPress={openLinkedIn}>
            <LinkedinIcon width={34} height={34} stroke="#FFFFFF" fill="none" />

            <View style={styles.socialContent}>
              <Text style={styles.contactLabel}>LinkedIn</Text>

              <Text style={styles.contactValue}>@elite.io</Text>
            </View>
          </TouchableOpacity>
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
    paddingBottom: 30,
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
    fontWeight: "600",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
  },

  description: {
    color: "#8E8E93",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 30,
  },

  card: {
    padding: 20,
    marginBottom: 24,
    borderRadius: 20,
    backgroundColor: "rgba(38,38,38,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    overflow: "hidden",
  },

  cardTitle: {
    color: "#C9C9C9",
    fontSize: 18,
    fontWeight: "500",
    marginBottom: 22,
  },

  contactRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconContainer: {
    width: 44,
    height: 44,

    justifyContent: "center",
    alignItems: "center",
  },

  contactContent: {
    marginLeft: 14,
  },

  socialContent: {
    marginLeft: 14,
  },

  socialRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },

  contactLabel: {
    color: "#A3A3A3",
    fontSize: 16,
    marginBottom: 2,
  },

  contactValue: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
  },
});
