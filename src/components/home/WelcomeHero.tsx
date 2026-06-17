import { LinearGradient } from "expo-linear-gradient";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

import { router } from "expo-router";
import useStocks from "../../hooks/useStocks";
import NotificationBell from "./NotificationBell";
import StockPick from "./StockPick";

const styles = StyleSheet.create({
  logo: {
    width: 120,
    height: 60,
    borderRadius: 0,
    marginRight: 16,
  },
});

export default function WelcomeHero() {
  const { stocks, loading } = useStocks();

  return (
    <LinearGradient
      colors={["#1E1E1E", "#2D2218", "#8C4A12", "#F98111"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{
        height: 430,
        borderRadius: 32,
        overflow: "hidden",
        marginBottom: 24,
      }}
    >
      {/* Background Chart */}
      <Image
        source={{
          uri: "https://images.pexels.com/photos/29611783/pexels-photo-29611783.jpeg",
        }}
        resizeMode="cover"
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0.08,
        }}
      />

      {/* Dark Overlay */}
      <View
        style={{
          ...StyleSheet.absoluteFillObject,
          backgroundColor: "rgba(0,0,0,0.15)",
        }}
      />

      {/* Content */}
      <View
        style={{
          flex: 1,
          paddingHorizontal: 24,
          paddingTop: 40,
          paddingBottom: 30,
        }}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              flex: 1,
            }}
          >
            <View style={{ flexShrink: 1 }}>
              <Text
                style={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: 16,
                }}
              >
                Welcome to
              </Text>
              <Image
                source={require("../../../assets/images/elite.io-logo.png")}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>
          </View>

          <NotificationBell />
        </View>

        {/* Spacer */}
        <View style={{ flex: 1 }} />

        {/* Picks Title */}
        <Text
          style={{
            color: "#FFFFFF",
            fontSize: 18,
            fontWeight: "700",
            marginBottom: 20,
          }}
        >
          Today's Picks
        </Text>

        {/* Stocks Row */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingRight: 12,
            }}
          >
            {loading ? (
              <Text
                style={{
                  color: "#FFFFFF",
                  opacity: 0.7,
                }}
              >
                Loading...
              </Text>
            ) : (
              stocks.map((stock) => (
                <StockPick
                  key={stock.symbol}
                  logo={stock.logo}
                  change={stock.change}
                  onPress={() =>
                    router.push({
                      pathname: "/stock-details",
                      params: {
                        symbol: stock.symbol,
                      },
                    })
                  }
                />
              ))
            )}
          </ScrollView>

          {/* <Text
            onPress={() => router.push("/allstocks")}
            style={{
              color: "#FFFFFF",
              fontSize: 20,
              fontWeight: "700",
              marginLeft: 5,
              marginBottom: 8,
            }}
          >
            View All
          </Text> */}
        </View>
      </View>
    </LinearGradient>
  );
}
