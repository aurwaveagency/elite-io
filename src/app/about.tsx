import { router } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import ChartIcon from "../../assets/icons/chart.svg";
import FeaturesIcon from "../../assets/icons/features.svg";
import InfoIcon from "../../assets/icons/info.svg";
import ContactIcon from "../../assets/icons/mail.svg";
import ShieldCheckIcon from "../../assets/icons/shield-check.svg";
import TargetIcon from "../../assets/icons/target.svg";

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

          <Text style={styles.headerTitle}>About Us</Text>
        </View>

        {/* Hero */}
        <View style={styles.heroCard}>
          <View style={styles.heroContent}>
            <View style={styles.heroIconContainer}>
              <Image
                source={require("../../assets/images/elite.io-logo.png")}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.heroSubtitle}>
              Empowering Smarter Investing
            </Text>

            {/* <Text style={styles.heroDescription}>
              Reliable market insights, stock analysis, company data, and
              financial information for modern investors.
            </Text> */}
          </View>
        </View>

        {/* Our Mission */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <TargetIcon width={30} height={30} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Our Mission</Text>

            <Text style={styles.cardDescription}>
              Our mission is to make financial market information more
              accessible, understandable, and convenient for investors, traders,
              and market enthusiasts. We believe that informed decisions start
              with reliable data and a great user experience.
            </Text>
          </View>
        </View>

        {/* What We Offer */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <FeaturesIcon width={30} height={30} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>What We Offer</Text>

            <Text style={styles.cardDescription}>
              Our application provides:
            </Text>

            <View style={styles.providerItem}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.providerText}>Real-time stock quotes</Text>
            </View>

            <View style={styles.providerItem}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.providerText}>Historical price charts</Text>
            </View>

            <View style={styles.providerItem}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.providerText}>
                Company profiles and information
              </Text>
            </View>

            <View style={styles.providerItem}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.providerText}>
                Market insights and trends
              </Text>
            </View>

            <View style={styles.providerItem}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.providerText}>
                Easy-to-use stock discovery tools
              </Text>
            </View>

            <Text style={styles.cardDescription}>
              We continuously work to improve our platform and deliver a better
              experience for our users.
            </Text>
          </View>
        </View>

        {/* Market Data */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <ChartIcon width={30} height={30} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Market Data</Text>

            <Text style={styles.cardDescription}>
              To provide accurate and timely financial information, our
              application utilizes trusted third-party market data providers,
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
              These providers supply company information, market quotes,
              historical pricing data, and other financial information displayed
              throughout the application.
            </Text>
          </View>
        </View>

        {/* Our Commitment */}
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
            <Text style={styles.cardTitle}>Our Commitment</Text>

            <Text style={styles.cardDescription}>
              We are committed to providing a secure, reliable, and intuitive
              experience for our users. We continuously enhance our platform's
              performance, design, and functionality while maintaining
              transparency and data integrity.
            </Text>
          </View>
        </View>

        {/* Important Notice */}
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <InfoIcon width={30} height={30} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.contentContainer}>
            <Text style={styles.cardTitle}>Important Notice</Text>

            <Text style={styles.cardDescription}>
              Elite.io provides financial information for informational and
              educational purposes only. The application does not provide
              financial, investment, legal, or tax advice. Users should conduct
              their own research and consult qualified professionals before
              making investment decisions.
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
              We value user feedback and are always looking for ways to improve.
              For questions, suggestions, or support requests, please contact us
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
    width: 120,
    // height: 50,

    borderRadius: 55,

    justifyContent: "center",
    alignItems: "center",

    // backgroundColor: "rgba(255,255,255,0.04)",

    // borderWidth: 1,
    // borderColor: "rgba(255,255,255,0.08)",

    // marginRight: 20,
    marginLeft: -10,
    marginBottom: 5,
  },

  logo: {
    width: 120,
    // height: 50,
  },

  heroContent: {
    flex: 1,
  },

  heroSubtitle: {
    color: "#F98111",
    fontSize: 15,
    fontWeight: "600",
    marginTop: 4,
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
