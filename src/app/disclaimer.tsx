import { router } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import DisclaimerIcon from "../../assets/icons/disclaimer.svg";

import ChartCheckIcon from "../../assets/icons/chart.svg";
import FinancialAdviceIcon from "../../assets/icons/dollar.svg";
import GlobeIcon from "../../assets/icons/globe.svg";
import InfoIcon from "../../assets/icons/info.svg";
import ContactIcon from "../../assets/icons/mail.svg";
import ShieldIcon from "../../assets/icons/shield-check.svg";
import UserCheckIcon from "../../assets/icons/user.svg";
import WarningIcon from "../../assets/icons/warning.svg";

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

          <Text style={styles.headerTitle}>Disclaimer</Text>
        </View>

        {/* Hero */}
        <View style={styles.heroCard}>
          <View style={styles.heroIconContainer}>
            <DisclaimerIcon
              width={45}
              height={45}
              stroke="#F98111"
              fill="none"
            />
          </View>

          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>Disclaimer</Text>

            <Text style={styles.heroSubtitle}>Last Updated: June 2026</Text>
          </View>
        </View>

        {/* General Information */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <InfoIcon width={30} height={30} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>General Information</Text>

            <Text style={styles.cardDescription}>
              The information provided through this application is for
              informational and educational purposes only. While we strive to
              provide accurate and up-to-date information, we make no
              representations or warranties regarding the completeness,
              accuracy, reliability, or availability of any information
              displayed within the application.
            </Text>
          </View>
        </View>

        {/* No Financial Advice */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <FinancialAdviceIcon
              width={30}
              height={30}
              stroke="#F98111"
              fill="none"
            />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>No Financial Advice</Text>

            <Text style={styles.cardDescription}>
              The content, stock prices, charts, company information, market
              data, and other materials provided by this application do not
              constitute financial, investment, legal, tax, or professional
              advice.
            </Text>
            <Text style={styles.cardDescription}>
              Users should consult qualified financial professionals before
              making any investment or trading decisions.
            </Text>
          </View>
        </View>

        {/* Market Data Accuracy */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <ChartCheckIcon
              width={30}
              height={30}
              stroke="#F98111"
              fill="none"
            />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Market Data Accuracy</Text>

            <Text style={styles.cardDescription}>
              Financial market data displayed in this application is obtained
              from third-party providers, including Finnhub and Twelve Data.
            </Text>
            <Text style={styles.cardDescription}>
              We do not guarantee the accuracy, completeness, timeliness, or
              reliability of any market data, quotes, charts, or financial
              information.
            </Text>
          </View>
        </View>

        {/* Investment Risk */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <WarningIcon width={30} height={30} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Investment Risk</Text>

            <Text style={styles.cardDescription}>
              Investing and trading in financial markets involve significant
              risk. Past performance does not guarantee future results.
            </Text>
            <Text style={styles.cardDescription}>
              Users acknowledge that all investment decisions are made at their
              own risk and that losses may occur.
            </Text>
          </View>
        </View>

        {/* Limitation of Liability */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <ShieldIcon width={30} height={30} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Limitation of Liability</Text>

            <Text style={styles.cardDescription}>
              Elite.io shall not be responsible for any direct, indirect,
              incidental, consequential, or special damages arising from:
            </Text>

            <View style={styles.providerItem}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.providerText}>Use of the application</Text>
            </View>

            <View style={styles.providerItem}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.providerText}>
                Reliance on market information
              </Text>
            </View>

            <View style={styles.providerItem}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.providerText}>
                Trading or investment decisions
              </Text>
            </View>

            <View style={styles.providerItem}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.providerText}>
                Data inaccuracies or delays
              </Text>
            </View>

            <View style={styles.providerItem}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.providerText}>
                Service interruptions or technical issues
              </Text>
            </View>
          </View>
        </View>

        {/* Third-Party Services */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <GlobeIcon width={30} height={30} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Third-Party Services</Text>

            <Text style={styles.cardDescription}>
              This application relies on third-party services to provide
              financial market information and analytics.
            </Text>
            <Text style={styles.cardDescription}>
              We are not responsible for the availability, accuracy, security,
              or performance of third-party services or their content.
            </Text>
          </View>
        </View>

        {/* User Responsibility */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <UserCheckIcon
              width={30}
              height={30}
              stroke="#F98111"
              fill="none"
            />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>User Responsibility</Text>

            <Text style={styles.cardDescription}>
              Users are solely responsible for verifying information before
              making financial decisions.
            </Text>
            <Text style={styles.cardDescription}>
              The use of this application does not create any advisory,
              fiduciary, or professional relationship between the user and Small
              Capital Canada.
            </Text>
          </View>
        </View>

        {/* Contact */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <ContactIcon width={30} height={30} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Contact Us</Text>

            <Text style={styles.cardDescription}>
              If you have questions regarding this Disclaimer, please contact us
              at:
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
