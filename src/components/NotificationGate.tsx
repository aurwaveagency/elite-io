import { useEffect, useState } from "react";

import {
  Alert,
  AppState,
  Linking,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import {
  hasNotificationPermission,
  requestNotificationPermission,
} from "../services/notifications";

export default function NotificationGate() {
  const [visible, setVisible] = useState(false);

  const checkPermission = async () => {
    try {
      const granted = await hasNotificationPermission();

      setVisible(!granted);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    checkPermission();

    const subscription = AppState.addEventListener("change", async (state) => {
      if (state === "active") {
        checkPermission();
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  const enableNotifications = async () => {
    const granted = await hasNotificationPermission();

    if (granted) {
      setVisible(false);
      return;
    }

    const requested = await requestNotificationPermission();

    if (requested) {
      setVisible(false);
      return;
    }

    Alert.alert(
      "Notifications Required",
      "Please enable notifications in Settings to continue using Elite.io",
      [
        {
          text: "Open Settings",
          onPress: () => Linking.openSettings(),
        },
      ],
    );
  };

  const exitApp = () => {
    if (Platform.OS === "android") {
      Linking.openSettings();
    }
  };

  return (
    <Modal visible={visible} animationType="fade" transparent={false}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Notifications Required</Text>

          <Text style={styles.description}>
            Elite.io requires notifications to deliver stock alerts, breaking
            news, market updates, and important account announcements.
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={enableNotifications}
          >
            <Text style={styles.primaryText}>Enable Notifications</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={exitApp}>
            <Text style={styles.secondaryText}>Open Settings</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1E1E1E",

    justifyContent: "center",
    alignItems: "center",

    paddingHorizontal: 24,
  },

  card: {
    width: "100%",
    padding: 24,
    borderRadius: 20,
    backgroundColor: "rgba(38,38,38,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },

  title: {
    color: "#FFF",

    fontSize: 28,
    fontWeight: "700",

    marginBottom: 12,
  },

  description: {
    color: "#B5B5B5",

    fontSize: 16,

    lineHeight: 24,

    marginBottom: 24,
  },

  primaryButton: {
    height: 56,

    backgroundColor: "#FA8112",

    borderRadius: 16,

    justifyContent: "center",
    alignItems: "center",
  },

  primaryText: {
    color: "#FFF",

    fontSize: 16,
    fontWeight: "700",
  },

  secondaryButton: {
    marginTop: 16,

    alignItems: "center",
  },

  secondaryText: {
    color: "#999",

    fontSize: 15,
  },
});
