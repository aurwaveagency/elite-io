import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";

import BottomNavigation from "../components/BottomNavigation";
import StockCard from "../components/StockCard";
import AllStocksHero from "../components/allstock-hero";

import { getRandomStocks } from "../services/stocks";

export default function AllStocks() {
  const [stocks, setStocks] = useState<any[]>([]);

  useEffect(() => {
    loadStocks();
  }, []);

  const loadStocks = async () => {
    const data = await getRandomStocks();
    setStocks(data);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={stocks}
        keyExtractor={(item) => item.symbol}
        renderItem={({ item }) => <StockCard stock={item} />}
        ListHeaderComponent={<AllStocksHero />}
        contentContainerStyle={{
          paddingHorizontal: 0,
          paddingBottom: 120,
        }}
        showsVerticalScrollIndicator={false}
      />

      <BottomNavigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1E1E1E",
  },
});
