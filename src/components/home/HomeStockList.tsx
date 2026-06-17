import React, { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";

import { getRandomStocks } from "../../services/stocks";
import StockCard from "../StockCard";

export default function HomeAllStocks() {
  const [stocks, setStocks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStocks();
  }, []);

  const loadStocks = async () => {
    try {
      const data = await getRandomStocks();

      setStocks(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View
        style={{
          paddingVertical: 30,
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
          color: "#FFF",
          fontSize: 28,
          fontWeight: "700",
          marginHorizontal: 20,
          marginBottom: 16,
        }}
      >
        All Stocks
      </Text>

      {stocks.map((stock) => (
        <StockCard key={stock.symbol} stock={stock} />
      ))}
    </View>
  );
}
