import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import NotificationBell from "./home/NotificationBell";

const styles = StyleSheet.create({
  logo: {
    width: 120,
    height: 60,
    marginRight: 16,
  },
});

export default function NewsHero() {
  return (
    <LinearGradient
      colors={["#1E1E1E", "#2D2218", "#8C4A12", "#F98111"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{
        height: 200,
        borderRadius: 32,
        overflow: "hidden",
        marginBottom: 24,
      }}
    >
      {/* Background Image */}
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

      {/* Overlay */}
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
          paddingTop: 30,
          paddingBottom: 30,
        }}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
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

          <NotificationBell />
        </View>
        {/* Title */}
        <View
          style={{
            flex: 1,
            justifyContent: "flex-end",
          }}
        >
          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 40,
              fontWeight: "700",
            }}
          >
            Today's Picks
          </Text>

          {/* <Text
            style={{
              color: "rgba(255,255,255,0.75)",
              fontSize: 16,
              marginTop: 4,
            }}
          >
            Latest Crypto & Market Updates
          </Text> */}
        </View>
      </View>
    </LinearGradient>
  );
}
