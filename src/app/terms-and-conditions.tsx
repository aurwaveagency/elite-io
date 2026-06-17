import { router } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import AgreementIcon from "../../assets/icons/agreement.svg";
import AppUsageIcon from "../../assets/icons/app-usage.svg";
import FinancialDisclaimerIcon from "../../assets/icons/chart.svg";
import LiabilityIcon from "../../assets/icons/liability.svg";
import MailIcon from "../../assets/icons/mail.svg";
import TermsIcon from "../../assets/icons/terms.svg";
import ThirdPartyIcon from "../../assets/icons/third-party.svg";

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

          <Text style={styles.headerTitle}>Terms and Conditions</Text>
        </View>

        {/* Hero */}
        <View style={styles.heroCard}>
          <View style={styles.heroIconContainer}>
            <TermsIcon width={45} height={45} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>Terms and Conditions</Text>

            <Text style={styles.heroSubtitle}>Last Updated: June 2026</Text>
          </View>
        </View>

        {/* Information We Collect */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <AgreementIcon
              width={30}
              height={30}
              stroke="#F98111"
              fill="none"
            />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Acceptance of Terms</Text>

            <Text style={styles.cardDescription}>
              By downloading, accessing, or using this application, you agree to
              be bound by these Terms and Conditions. If you do not agree with
              any part of these terms, please discontinue use of the
              application.
            </Text>
          </View>
        </View>

        {/* How We Use Information */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <AppUsageIcon width={30} height={30} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Use of the Application</Text>

            <Text style={styles.cardDescription}>
              This application is provided for informational and educational
              purposes only. Users are responsible for their own investment
              decisions and should conduct independent research before making
              any financial or trading decisions.
            </Text>
          </View>
        </View>

        {/* Data Provider */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <FinancialDisclaimerIcon
              width={30}
              height={30}
              stroke="#F98111"
              fill="none"
            />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>
              Financial Information Disclaimer
            </Text>

            <Text style={styles.cardDescription}>
              Stock prices, charts, company information, and market data
              displayed within the application are provided by third-party data
              providers. While we strive to provide accurate information, we do
              not guarantee the accuracy, completeness, or reliability of any
              market data.
            </Text>
            <Text style={styles.cardDescription}>
              Nothing contained in this application constitutes financial,
              investment, legal, or tax advice.
            </Text>
          </View>
        </View>

        {/* Security */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <ThirdPartyIcon
              width={30}
              height={30}
              stroke="#F98111"
              fill="none"
            />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Third-Party Services</Text>

            <Text style={styles.cardDescription}>
              This application utilizes third-party services, including Finnhub
              and Twelve Data, to provide financial market information. Use of
              these services may be subject to their respective terms, policies,
              and conditions.
            </Text>
            <Text style={styles.cardDescription}>
              We are not responsible for the availability, accuracy, or
              performance of third-party services.
            </Text>
          </View>
        </View>

        {/* Third-Party Services */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <LiabilityIcon
              width={30}
              height={30}
              stroke="#F98111"
              fill="none"
            />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Limitation of Liability</Text>

            <Text style={styles.cardDescription}>
              Elite.io shall not be held liable for any direct, indirect,
              incidental, consequential, or special damages arising from the use
              of this application, including but not limited to investment
              losses, trading decisions, data inaccuracies, or service
              interruptions.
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
              If you have any questions regarding these Terms and Conditions,
              please contact us at:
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
