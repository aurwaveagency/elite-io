import { router } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import ChartIcon from "../../assets/icons/chart.svg";
import GlobeIcon from "../../assets/icons/globe.svg";
import MailIcon from "../../assets/icons/mail.svg";
import CNGPrivacy from "../../assets/icons/policy-stroke.svg";
import PrivacyIcon from "../../assets/icons/privacy.svg";
import ShieldCheckIcon from "../../assets/icons/shield-check.svg";
import ThirdParty from "../../assets/icons/third-party.svg";
import UserIcon from "../../assets/icons/user.svg";

import BottomNavigation from "../components/BottomNavigation";

export default function PrivacyPolicyScreen() {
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

          <Text style={styles.headerTitle}>Privacy Policy</Text>
        </View>

        {/* Hero */}
        <View style={styles.heroCard}>
          <View style={styles.heroIconContainer}>
            <PrivacyIcon width={45} height={45} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>Privacy Policy</Text>

            <Text style={styles.heroSubtitle}>Last Updated: June 2026</Text>
          </View>
        </View>

        {/* Information We Collect */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <UserIcon width={30} height={30} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Information We Collect</Text>

            <Text style={styles.cardDescription}>
              We may collect limited information related to your use of the
              application, including device information, app performance data,
              crash reports, and anonymous usage statistics. We do not collect
              sensitive personal information unless voluntarily provided by you.
            </Text>
          </View>
        </View>

        {/* How We Use Information */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <ChartIcon width={30} height={30} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>How We Use Information</Text>

            <Text style={styles.cardDescription}>
              The information we collect is used to:
            </Text>

            <View style={styles.providerItem}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.providerText}>
                Improve app performance and reliability
              </Text>
            </View>

            <View style={styles.providerItem}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.providerText}>Enhance user experience</Text>
            </View>

            <View style={styles.providerItem}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.providerText}>
                Monitor application stability
              </Text>
            </View>

            <View style={styles.providerItem}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.providerText}>
                Deliver relevant stock market data and features
              </Text>
            </View>

            <View style={styles.providerItem}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.providerText}>
                Respond to support requests
              </Text>
            </View>
          </View>
        </View>

        {/* Data Provider */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <GlobeIcon width={30} height={30} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Market Data Providers</Text>

            <Text style={styles.cardDescription}>
              This application uses third-party financial data providers,
              including:
            </Text>

            <View style={styles.providerItem}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.providerText}>Finnhub</Text>
            </View>

            <View style={styles.providerItem}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.providerText}>Twelve Data</Text>
            </View>

            <Text style={styles.cardDescription}>
              These services provide stock market information, company profiles,
              charts, and financial data. Their use of information is governed
              by their respective privacy policies and terms of service.
            </Text>
          </View>
        </View>

        {/* Security */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <ShieldCheckIcon
              width={30}
              height={30}
              stroke="#F98111"
              fill="none"
            />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Data Security</Text>

            <Text style={styles.cardDescription}>
              We implement reasonable technical and organizational measures to
              protect information processed through the application. However, no
              method of transmission over the internet or electronic storage is
              completely secure, and we cannot guarantee absolute security.
            </Text>
          </View>
        </View>

        {/* Third-Party Services */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <ThirdParty width={30} height={30} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Third-Party Services</Text>

            <Text style={styles.cardDescription}>
              The application may utilize third-party services for analytics,
              market data, crash reporting, and performance monitoring. These
              providers may collect information in accordance with their own
              privacy policies.
            </Text>
          </View>
        </View>

        {/* Changes to This Policy */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <CNGPrivacy width={30} height={30} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Changes to This Policy</Text>

            <Text style={styles.cardDescription}>
              We may update this Privacy Policy from time to time. Any changes
              will be reflected on this page, along with an updated revision
              date.
            </Text>
          </View>
        </View>

        {/* Contact */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <MailIcon width={30} height={30} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Contact Us</Text>

            <Text style={styles.cardDescription}>
              If you have any questions regarding this Privacy Policy or our
              data practices, please contact us at:
            </Text>

            <Text style={styles.email}>info@elite.io</Text>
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
    paddingBottom: 40,
  },

  header: {
    alignItems: "center",
    marginBottom: 20,
  },

  backButton: {
    position: "absolute",
    left: 0,
  },

  backArrow: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "600",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
  },

  heroCard: {
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
    padding: 20,
    marginBottom: 24,
    borderRadius: 20,
    backgroundColor: "rgba(38,38,38,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },

  heroIconContainer: {
    width: 50,
    height: 50,

    borderRadius: 55,

    justifyContent: "center",
    alignItems: "center",

    // backgroundColor: "#1E1E1E",

    // borderWidth: 1,
    // borderColor: "rgba(255,255,255,0.25)",

    marginRight: 15,
  },

  heroContent: {
    flex: 1,
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
  },

  heroSubtitle: {
    color: "#A7A7A7",
    fontSize: 16,
    marginTop: 8,
  },

  card: {
    flexDirection: "row",
    overflow: "hidden",
    padding: 20,
    marginBottom: 24,
    borderRadius: 20,
    backgroundColor: "rgba(38,38,38,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },

  iconContainer: {
    width: 30,
    height: 30,

    borderRadius: 39,

    justifyContent: "center",
    alignItems: "center",

    // backgroundColor: "#1E1E1E",

    // borderWidth: 1,
    // borderColor: "rgba(255,255,255,0.25)",

    marginRight: 15,
  },

  contentContainer: {
    flex: 1,
  },

  cardTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 8,
  },

  cardDescription: {
    color: "#C8C8C8",
    fontSize: 14,
    lineHeight: 22,
  },

  providerItem: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  checkMark: {
    color: "#F98111",
    fontSize: 14,
    fontWeight: "700",
    marginRight: 10,
  },

  providerText: {
    color: "#C8C8C8",
    fontSize: 14,
    lineHeight: 22,
  },

  email: {
    color: "#F98111",
    fontSize: 16,
    fontWeight: "600",
    marginTop: 14,
  },
});
