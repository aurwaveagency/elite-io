import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { useColorScheme } from "react-native";
import NetworkGate from "../components/NetworkGate";
import NotificationGate from "../components/NotificationGate";
import "../global.css";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <NetworkGate />
      <NotificationGate />
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="stock-details" options={{ headerShown: false }} />
        <Stack.Screen name="settings" options={{ headerShown: false }} />
        <Stack.Screen name="privacy-policy" options={{ headerShown: false }} />
        <Stack.Screen
          name="terms-and-conditions"
          options={{ headerShown: false }}
        />
        <Stack.Screen name="disclaimer" options={{ headerShown: false }} />
        <Stack.Screen name="about" options={{ headerShown: false }} />
        <Stack.Screen name="allstocks" options={{ headerShown: false }} />
        <Stack.Screen name="faq" options={{ headerShown: false }} />
        <Stack.Screen name="contact" options={{ headerShown: false }} />
        <Stack.Screen name="news" options={{ headerShown: false }} />
        <Stack.Screen name="single-news" options={{ headerShown: false }} />
        <Stack.Screen name="todaysPicks" options={{ headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}
<Stack
  screenOptions={{
    headerShown: false,
  }}
>
  <Stack.Screen name="index" />
  <Stack.Screen name="stock-details" />
  <Stack.Screen name="settings" />
  <Stack.Screen name="privacy-policy" />
  <Stack.Screen name="terms-and-conditions" />
  <Stack.Screen name="disclaimer" />
  <Stack.Screen name="about" />
  <Stack.Screen name="allstocks" />
  <Stack.Screen name="faq" />
  <Stack.Screen name="contact" />
  <Stack.Screen name="news" />
  <Stack.Screen name="single-news" />
  <Stack.Screen name="todaysPicks" />
</Stack>;
