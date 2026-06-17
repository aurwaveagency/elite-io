import React from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

import useStocks from "../../hooks/useStocks";
import StockCard from "./StockCard";

export default function StockCarousel() {
  const { stocks, loading } = useStocks();

  if (loading) {
    return (
      <View
        style={{
          height: 300,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color="#FA8112" />
      </View>
    );
  }

  return (
    <View
      style={{
        marginTop: 24,
      }}
    >
      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 28,
          fontWeight: "700",
          marginHorizontal: 20,
          marginBottom: 20,
        }}
      >
        Today's Picks
      </Text>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={stocks}
        keyExtractor={(item) => item.symbol}
        contentContainerStyle={{
          paddingHorizontal: 20,
        }}
        renderItem={({ item }) => <StockCard stock={item} />}
      />
    </View>
  );
}
