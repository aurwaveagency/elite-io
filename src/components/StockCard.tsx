import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function StockCard({ stock }: any) {
  const positive = Number(stock.change) >= 0;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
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
      {/* Left */}
      <View style={styles.left}>
        <Image
          source={{
            uri: stock.logo || "https://via.placeholder.com/100",
          }}
          style={styles.logo}
        />

        <View style={styles.info}>
          <Text style={styles.symbol}>{stock.symbol}</Text>

          <Text style={styles.company} numberOfLines={1}>
            {stock.name}
          </Text>
        </View>
      </View>

      {/* Right */}
      <View style={styles.right}>
        <Text style={styles.price}>${Number(stock.price || 0).toFixed(2)}</Text>

        <View
          style={[
            styles.badge,
            {
              backgroundColor: positive
                ? "rgba(0,208,156,0.15)"
                : "rgba(255,77,103,0.15)",
            },
          ]}
        >
          <Text
            style={[
              styles.change,
              {
                color: positive ? "#00D09C" : "#FF4D67",
              },
            ]}
          >
            {positive ? "+" : ""}
            {Number(stock.change || 0).toFixed(2)}%
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 88,
    backgroundColor: "#242424",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    marginBottom: 12,
    marginHorizontal: 20,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  logo: {
    width: 40,
    height: 40,
    borderRadius: 21,
    backgroundColor: "#111",
  },

  info: {
    marginLeft: 12,
    flex: 1,
  },

  symbol: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "500",
  },

  company: {
    color: "#A0A0A0",
    fontSize: 12,
    marginTop: 2,
  },

  right: {
    alignItems: "flex-end",
    marginLeft: 10,
  },

  price: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
  },

  badge: {
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },

  change: {
    fontSize: 12,
    fontWeight: "700",
  },
});
