import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ArrowDownIcon from "../../../assets/icons/ArrowDownIcon.svg";
import ArrowUpIcon from "../../../assets/icons/ArrowUpIcon.svg";

export default function StockCard({ stock }: any) {
  const positive = Number(stock.change) >= 0;

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/stock-details",
          params: {
            symbol: stock.symbol,
          },
        })
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.symbolWrap}>
          <Image source={{ uri: stock.logo }} style={styles.logo} />

          <Text style={styles.symbol}>{stock.symbol}</Text>
        </View>

        <Text
          style={[
            styles.change,
            {
              color: positive ? "#00D09C" : "#FF3B30",
            },
          ]}
        >
          {positive ? "+" : ""}
          {Number(stock.change).toFixed(2)}%
        </Text>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.label}>Stock Price:</Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "flex-end",
            }}
          >
            <Text style={styles.price}>$ {Number(stock.price).toFixed(2)}</Text>
          </View>
        </View>

        <View
          style={[
            styles.trendCircle,
            {
              backgroundColor: positive
                ? "rgba(0,208,156,0.12)"
                : "rgba(255,59,48,0.12)",
            },
          ]}
        >
          {/* <Text
            style={{
              color: positive ? "#00D09C" : "#FF3B30",
              fontSize: 20,
              fontWeight: "700",
            }}
          >
            {positive ? "▲" : "▼"}
          </Text> */}
          {positive ? (
            <ArrowUpIcon width={22} height={22} fill="#00D09C" />
          ) : (
            <ArrowDownIcon width={22} height={22} fill="#FF3B30" />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 220,
    height: 160,

    backgroundColor: "#242424",

    borderRadius: 20,

    padding: 18,

    marginRight: 16,

    borderWidth: 1,

    borderColor: "rgba(255,255,255,0.15)",
  },

  header: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",
  },

  symbolWrap: {
    flexDirection: "row",

    alignItems: "center",
  },

  logo: {
    width: 36,
    height: 36,

    borderRadius: 18,

    backgroundColor: "#111",
  },

  symbol: {
    color: "#FFF",

    fontSize: 18,

    fontWeight: "600",

    marginLeft: 10,
  },

  change: {
    fontSize: 16,

    fontWeight: "500",
  },

  footer: {
    flex: 1,

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "flex-end",

    marginTop: 25,
  },

  label: {
    color: "#9A9A9A",

    fontSize: 14,

    marginBottom: 0,
  },

  price: {
    color: "#FFF",

    fontSize: 18,

    fontWeight: "500",

    lineHeight: 44,
  },

  trendCircle: {
    width: 30,
    height: 30,

    borderRadius: 23,

    justifyContent: "center",

    alignItems: "center",
  },
});
