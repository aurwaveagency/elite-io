import { ScrollView, View } from "react-native";

import BottomNavigation from "../components/BottomNavigation";
import BannerCarousel from "../components/home/BannerCarousel";
import FeatureCards from "../components/home/FeatureCards";
import HomeStockList from "../components/home/HomeStockList";
import StockCarousel from "../components/home/StockCarousel";
import WelcomeHero from "../components/home/WelcomeHero";

export default function HomeScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#1E1E1E",
      }}
    >
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 120,
        }}
        showsVerticalScrollIndicator={false}
      >
        <WelcomeHero />
        <FeatureCards />
        <BannerCarousel />
        <StockCarousel />
        <HomeStockList />
      </ScrollView>
      {/* Bottom Navigation Bar */}
      <BottomNavigation />
    </View>
  );
}
