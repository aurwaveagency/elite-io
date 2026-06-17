import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import BottomNavigation from "../components/BottomNavigation";
import NewsHero from "../components/news-hero";
import { getLatestNews, NewsArticle } from "../services/news";

export default function NewsScreen() {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadNews = async () => {
    try {
      const data = await getLatestNews();
      setNews(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadNews();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadNews();
  };

  const renderItem = ({ item }: { item: NewsArticle }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.newsCard}
        onPress={() =>
          router.push({
            pathname: "/single-news",
            params: {
              url: item.link,
              title: item.title,
            },
          })
        }
      >
        <Image
          source={
            item.image
              ? { uri: item.image }
              : require("../../assets/images/elite.io-logo.png")
          }
          defaultSource={require("../../assets/images/elite.io-logo.png")}
          style={styles.newsImage}
        />

        <View style={styles.newsContent}>
          <Text numberOfLines={3} style={styles.newsTitle}>
            {item.title}
          </Text>

          {/* <Text numberOfLines={2} style={styles.newsDescription}>
            {item.description
              ?.replace(/<[^>]*>?/gm, "")
              ?.replace(/&nbsp;/g, " ")}
          </Text> */}
        </View>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#FA8112" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* News List */}

      <FlatList
        data={news}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<NewsHero />}
        contentContainerStyle={{
          paddingHorizontal: 0,
          paddingBottom: 120,
          paddingTop: 20,
        }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#FA8112"
          />
        }
      />

      <BottomNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1E1E1E",
  },

  loaderContainer: {
    flex: 1,
    backgroundColor: "#1E1E1E",
    justifyContent: "center",
    alignItems: "center",
  },

  newsCard: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#3A3A3D",

    borderRadius: 20,

    padding: 14,
    marginHorizontal: 20,

    marginBottom: 16,

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },

  newsImage: {
    width: 128,
    height: 86,
    borderRadius: 4,
    backgroundColor: "#111",
    resizeMode: "contain",
  },

  newsContent: {
    flex: 1,
    marginLeft: 16,
    justifyContent: "center",
  },

  newsTitle: {
    color: "#FFFFFF",

    fontSize: 15,

    fontWeight: "600",

    lineHeight: 22,
  },

  newsDescription: {
    color: "#8F8F93",

    fontSize: 13,

    lineHeight: 18,
  },
});
