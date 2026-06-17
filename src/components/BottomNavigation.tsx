import { BlurView } from "expo-blur";
import { router, usePathname } from "expo-router";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import AllStocksIcon from "../../assets/icons/allstocks.svg";
import HomeIcon from "../../assets/icons/home.svg";
import NewsIcon from "../../assets/icons/news.svg";
import SettingsIcon from "../../assets/icons/settings.svg";
import TodayPicks from "../../assets/icons/todaypicks.svg";

export default function BottomNavigation() {
  const pathname = usePathname();

  const activeColor = "#FFFFFF";
  const inactiveColor = "#6D6D6D";

  return (
    <View style={styles.bottomNavContainer}>
      <BlurView intensity={100} tint="dark" style={styles.bottomNav}>
        <View style={styles.navContent}>
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push("/allstocks")}
          >
            <AllStocksIcon
              width={30}
              height={30}
              stroke={
                ["/allstocks", "/stock-details"].includes(pathname)
                  ? activeColor
                  : inactiveColor
              }
              fill="none"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push("/todaysPicks")}
          >
            <TodayPicks
              width={30}
              height={30}
              stroke={pathname === "/todaysPicks" ? activeColor : inactiveColor}
              fill="none"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push("/")}
          >
            <HomeIcon
              width={34}
              height={34}
              stroke={pathname === "/" ? activeColor : inactiveColor}
              fill="none"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push("/news")}
          >
            <NewsIcon
              width={30}
              height={30}
              stroke={
                ["/news", "/single-news"].includes(pathname)
                  ? activeColor
                  : inactiveColor
              }
              fill="none"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push("/settings")}
          >
            <SettingsIcon
              width={30}
              height={30}
              stroke={
                [
                  "/settings",
                  "/privacy-policy",
                  "/terms-and-conditions",
                  "/disclaimer",
                  "/about",
                  "/faq",
                  "/contact",
                ].includes(pathname)
                  ? activeColor
                  : inactiveColor
              }
              fill="none"
            />
          </TouchableOpacity>
        </View>
      </BlurView>
    </View>
  );
}
const styles = StyleSheet.create({
  bottomNavContainer: {
    position: "absolute",
    left: 20,
    right: 20,
    bottom: 20,
  },

  bottomNav: {
    width: "100%",
    height: 60,
    borderRadius: 40,
    overflow: "hidden",
    borderWidth: 1,
    backgroundColor: "#000000",
    borderColor: "rgba(255,255,255,0.10)",
  },
  navContent: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  navItem: {
    width: 30,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
  },
});
