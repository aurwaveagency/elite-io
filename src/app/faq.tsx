import { router } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import BottomNavigation from "../components/BottomNavigation";

import FaqIcon from "../../assets/icons/about.svg";
import ClockIcon from "../../assets/icons/clock.svg";
import DatabaseIcon from "../../assets/icons/database.svg";
import InfoIcon from "../../assets/icons/info.svg";
import ContactIcon from "../../assets/icons/mail.svg";
import RefreshIcon from "../../assets/icons/refresh.svg";
import TradingIcon from "../../assets/icons/trading.svg";
import WalletIcon from "../../assets/icons/wallet.svg";

const FAQ_DATA = [
  {
    icon: DatabaseIcon,
    title: "Where does the stock data come from?",
    answer:
      "Stock prices, charts, and company information are provided by trusted financial data providers including Finnhub and Twelve Data.",
  },
  {
    icon: ClockIcon,
    title: "Are stock prices real-time?",
    answer:
      "Most market data is delivered in near real-time. Availability may vary depending on exchange rules and provider limitations.",
  },
  {
    icon: TradingIcon,
    title: "Can I trade stocks using this app?",
    answer:
      "No. This application provides financial information and market insights only. It does not facilitate stock trading.",
  },
  {
    icon: WalletIcon,
    title: "Is the app free to use?",
    answer:
      "Yes. Core features are available free of charge. Additional premium features may be introduced in future releases.",
  },
  {
    icon: InfoIcon,
    title: "Does the app provide financial advice?",
    answer:
      "No. The application is intended for informational and educational purposes only and should not be considered financial advice.",
  },
  {
    icon: RefreshIcon,
    title: "How often is market data updated?",
    answer:
      "Market data is refreshed regularly according to the update frequency provided by our data partners.",
  },
  {
    icon: ContactIcon,
    title: "How can I contact support?",
    answer: "You can reach our support team at info@elite.io.",
  },
];

export default function FAQScreen() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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

          <Text style={styles.headerTitle}>FAQ</Text>
        </View>

        {/* Hero */}
        <View style={styles.heroCard}>
          <View style={styles.heroIconContainer}>
            <FaqIcon width={45} height={45} stroke="#F98111" fill="none" />
          </View>

          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>FAQ</Text>

            <Text style={styles.heroSubtitle}>Frequently Asked Questions</Text>

            {/* <Text style={styles.heroDescription}>
              Find answers to common questions about stocks, market data, and
              app features.
            </Text> */}
          </View>
        </View>

        {/* FAQ List */}
        {FAQ_DATA.map((item, index) => {
          const Icon = item.icon;
          const isOpen = openIndex === index;

          return (
            <View style={styles.faqCard}>
              <TouchableOpacity
                style={styles.faqHeader}
                onPress={() => setOpenIndex(isOpen ? null : index)}
              >
                <View style={styles.faqLeft}>
                  <View style={styles.iconCircle}>
                    <Icon width={30} height={30} stroke="#F98111" fill="none" />
                  </View>

                  <Text style={styles.question}>{item.title}</Text>
                </View>

                <Text style={styles.plus}>{isOpen ? "−" : "+"}</Text>
              </TouchableOpacity>

              {isOpen && (
                <View style={styles.answerContainer}>
                  <Text style={styles.answer}>{item.answer}</Text>
                </View>
              )}
            </View>
          );
        })}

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
    marginBottom: 24,
  },

  backButton: {
    position: "absolute",
    left: 0,
  },

  backArrow: {
    color: "#FFFFFF",
    fontSize: 30,
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
  },

  heroCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 24,
    marginBottom: 24,
    borderRadius: 20,
    backgroundColor: "rgba(38,38,38,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    overflow: "hidden",
  },

  heroIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
    // backgroundColor: "rgba(255,255,255,0.04)",
    // borderWidth: 1,
    // borderColor: "rgba(255,255,255,0.08)",
    marginRight: 15,
  },

  heroContent: {
    flex: 1,
  },

  heroTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
  },

  heroSubtitle: {
    color: "#F98111",
    fontSize: 16,
    fontWeight: "500",
    marginTop: 4,
  },

  heroDescription: {
    color: "#BDBDBD",
    marginTop: 12,
    fontSize: 15,
    lineHeight: 24,
  },

  faqCard: {
    marginBottom: 16,
    overflow: "hidden",
    borderRadius: 20,
    backgroundColor: "rgba(38,38,38,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },

  faqHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 18,
  },

  faqLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  iconCircle: {
    width: 30,
    height: 30,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    // backgroundColor: "rgba(255,255,255,0.04)",
    marginRight: 16,
  },

  question: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
  },

  plus: {
    color: "#FFFFFF",
    fontSize: 26,
    width: 40,
    textAlign: "center",
  },

  answerContainer: {
    paddingHorizontal: 18,
    paddingBottom: 18,
  },

  answer: {
    color: "#BDBDBD",
    fontSize: 14,
    lineHeight: 22,
  },
});
