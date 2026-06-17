import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { LineChart } from "react-native-chart-kit";
import BottomNavigation from "../components/BottomNavigation";
import StockCarousel from "../components/home/StockCarousel";
import {
  getCompanyProfile,
  getHistoricalPrices,
  getStockQuote,
} from "../services/stocks";
const screenWidth = Dimensions.get("window").width;

export default function StockDetails() {
  const { symbol } = useLocalSearchParams();
  const [profile, setProfile] = useState<any>(null);
  const [quote, setQuote] = useState<any>(null);
  const [chartData, setChartData] = useState<
    {
      label: string;
      y: number;
    }[]
  >([]);
  const [loading, setLoading] = useState(true);
  // const [selectedRange, setSelectedRange] = useState("1W");

  useEffect(() => {
    loadData();
  }, [symbol]);

  const loadData = async () => {
    try {
      setLoading(true);

      // const currentSymbol = String(symbol || "AAPL");
      const currentSymbol = symbol as string;

      const [profileData, quoteData, historyData] = await Promise.all([
        getCompanyProfile(currentSymbol),
        getStockQuote(currentSymbol),
        getHistoricalPrices(currentSymbol),
      ]);

      setProfile(profileData);
      setQuote(quoteData);

      if (historyData?.values?.length > 0) {
        const formatted = historyData.values.reverse().map((item: any) => ({
          label: item.datetime,
          y: Number(item.close),
        }));

        setChartData(formatted);
      }

      setLoading(false);
    } catch (error) {
      console.log("LOAD ERROR:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.whiteText}>Loading...</Text>
      </View>
    );
  }

  const percentChange = Number(quote?.percent_change || 0);
  const isPositive = percentChange >= 0;
  const currency = quote?.currency || "USD";
  const closePrice = Number(quote?.close || 0).toFixed(2);
  const formattedPercent = percentChange.toFixed(2);

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Page Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 30,
            marginTop: 30,
            marginLeft: 20,
            marginRight: 20,
          }}
        >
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

          <Text
            style={{
              color: "#fff",
              fontSize: 20,
              fontWeight: "700",
            }}
          >
            Stock Details
          </Text>
        </View>

        {/* Stock Company */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 30,
            paddingLeft: 20,
            paddingRight: 20,
          }}
        >
          <Image
            source={{ uri: profile.logo }}
            style={{
              width: 60,
              height: 60,
              borderRadius: 100,
              backgroundColor: "#111",
            }}
          />

          <View
            style={{
              marginLeft: 15,
            }}
          >
            <Text
              style={{
                color: "#fff",
                fontSize: 20,
                fontWeight: "600",
              }}
            >
              {profile.ticker}
            </Text>

            <Text
              style={{
                color: "#888",
                marginTop: 2,
              }}
            >
              {profile.name}
            </Text>
          </View>
        </View>

        {/* Stock Prices */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 25,
            paddingLeft: 20,
            paddingRight: 20,
          }}
        >
          <Text
            style={{
              color: "#fff",
              fontSize: 18,
              fontWeight: "500",
            }}
          >
            ${quote.close}
          </Text>

          <View
            style={[
              styles.pill,
              {
                backgroundColor: isPositive ? "#22c55e" : "#ef4444",
                marginLeft: 10,
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 12,
              },
            ]}
          >
            <Text
              style={{
                color: "#fff",
                fontWeight: "500",
              }}
            >
              {quote.percent_change}%
            </Text>
          </View>

          <Text
            style={{
              color: "#888",
              marginLeft: 10,
            }}
          >
            Today
          </Text>
        </View>

        {/* Chart Section */}
        <View style={styles.chartContainer}>
          {chartData.length > 0 ? (
            <LineChart
              data={{
                labels: chartData.map((item, index) => {
                  if (index % 5 !== 0) return "";

                  return item?.label ? item.label.substring(5) : "";
                }),

                datasets: [
                  {
                    data: chartData.map((item) => item.y),
                  },
                ],
              }}
              width={screenWidth - 30}
              height={250}
              withDots={true}
              withInnerLines={true}
              withOuterLines={false}
              withHorizontalLines={true}
              withVerticalLines={false}
              withHorizontalLabels={true}
              withVerticalLabels={true}
              yLabelsOffset={10}
              xLabelsOffset={5}
              fromZero={false}
              chartConfig={{
                backgroundGradientFrom: "#1E1E1E",

                backgroundGradientTo: "#1E1E1E",

                decimalPlaces: 2,

                color: () => (isPositive ? "#22c55e" : "#ef4444"),

                labelColor: () => "#FFFFFF",

                propsForDots: {
                  r: "3",
                  strokeWidth: "1",
                },

                propsForBackgroundLines: {
                  stroke: "#333333",
                  strokeWidth: 1,
                },

                propsForLabels: {
                  fontSize: 11,
                },
              }}
              bezier
              style={{
                borderRadius: 20,
                marginLeft: -10,
              }}
            />
          ) : (
            <View style={styles.chartPlaceholder}>
              <Text style={styles.whiteText}>Loading Chart...</Text>
            </View>
          )}
        </View>

        {/* Today's Picks */}
        <StockCarousel />
      </ScrollView>

      {/* Bottom Navigation Bar */}
      <BottomNavigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1E1E1E",
    // paddingHorizontal: 20,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#1E1E1E",
    justifyContent: "center",
    alignItems: "center",
  },
  whiteText: {
    color: "#fff",
  },
  scrollContent: {
    paddingBottom: 150,
  },
  headerSection: {
    padding: 24,
    paddingTop: 20,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  logo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#1c1c1e",
  },
  profileTextContainer: {
    marginLeft: 12,
  },
  tickerText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
  companyNameText: {
    color: "#8e8e93",
    fontSize: 14,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "nowrap",
  },
  priceText: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "700",
    marginRight: 10,
  },
  pill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 10,
  },
  pillText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  todayText: {
    color: "#8e8e93",
    fontSize: 16,
  },
  chartContainer: {
    width: "100%",
    paddingHorizontal: 10,
    overflow: "visible",
    marginBottom: 20,
  },
  chartStyle: {
    borderRadius: 20,
    width: "100%",
  },
  chartPlaceholder: {
    height: 200,
    justifyContent: "center",
    alignItems: "center",
  },
});
