import { router, useLocalSearchParams } from "expo-router";
import {
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { WebView } from "react-native-webview";
import BottomNavigation from "../components/BottomNavigation";

export default function SingleNewsScreen() {
  const { url, title } = useLocalSearchParams();

  const articleUrl = String(url || "");

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle} numberOfLines={1}>
          {title || "News"}
        </Text>

        <View style={{ width: 32 }} />
      </View>

      {/* Android / iOS */}
      {Platform.OS !== "web" ? (
        <WebView
          source={{ uri: articleUrl }}
          startInLoadingState
          javaScriptEnabled
          domStorageEnabled
          style={styles.webview}
        />
      ) : (
        /* Web */
        <iframe
          src={articleUrl}
          style={{
            flex: 1,
            width: "100%",
            height: "100%",
            border: "none",
            backgroundColor: "#fff",
          }}
          title="News Article"
        />
      )}
      <BottomNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1B1B1D",
  },

  header: {
    height: 80,
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "center",

    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.08)",
  },

  backButton: {
    width: 32,
    justifyContent: "center",
    alignItems: "center",
  },

  backArrow: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "600",
  },

  headerTitle: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginHorizontal: 12,
  },

  webview: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
