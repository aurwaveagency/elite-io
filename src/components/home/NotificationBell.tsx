import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { TouchableOpacity, View } from "react-native";

export default function NotificationBell() {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => router.push("/todaysPicks")}
      style={{
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Ionicons name="notifications-outline" size={28} color="white" />

      <View
        style={{
          position: "absolute",
          top: 8,
          right: 6,
          width: 12,
          height: 12,
          borderRadius: 6,
          backgroundColor: "#F98111",
        }}
      />
    </TouchableOpacity>
  );
}
