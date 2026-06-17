import React from "react";
import { ActivityIndicator, FlatList, StyleSheet, View } from "react-native";

import BottomNavigation from "../components/BottomNavigation";
import TodaysPicksHero from "../components/todays-picks-hero";
import TodaysPicksCards from "../components/todaysPicksCards";

import useStocks from "../hooks/useStocks";

export default function TodaysPicks() {
  const { stocks, loading } = useStocks();

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#FA8112" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={stocks}
        keyExtractor={(item) => item.symbol}
        renderItem={({ item }) => <TodaysPicksCards stock={item} />}
        ListHeaderComponent={<TodaysPicksHero />}
        contentContainerStyle={{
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

  loader: {
    flex: 1,
    backgroundColor: "#1E1E1E",
    justifyContent: "center",
    alignItems: "center",
  },
});
