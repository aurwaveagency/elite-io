import NetInfo from "@react-native-community/netinfo";
import { useEffect, useRef, useState } from "react";

import {
  ActivityIndicator,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { notifyNetworkRestored } from "../utils/networkEvents";

export default function NetworkGate() {
  const [connected, setConnected] = useState(true);

  const [checking, setChecking] = useState(false);

  const previousConnection = useRef(true);

  const updateConnection = (isOnline: boolean) => {
    const wasOffline = previousConnection.current === false;

    previousConnection.current = isOnline;

    setConnected(isOnline);

    if (wasOffline && isOnline) {
      notifyNetworkRestored();
    }
  };

  const checkWebConnection = async () => {
    try {
      if (!navigator.onLine) {
        updateConnection(false);
        return;
      }

      await fetch("https://www.google.com/favicon.ico", {
        method: "HEAD",
        cache: "no-store",
        mode: "no-cors",
      });

      updateConnection(true);
    } catch {
      updateConnection(false);
    }
  };

  const checkMobileConnection = async () => {
    try {
      const state = await NetInfo.fetch();

      updateConnection(state.isConnected === true);
    } catch {
      updateConnection(false);
    }
  };

  const checkConnection = async () => {
    if (Platform.OS === "web") {
      await checkWebConnection();
    } else {
      await checkMobileConnection();
    }
  };

  useEffect(() => {
    checkConnection();

    if (Platform.OS === "web") {
      const onlineHandler = () => checkWebConnection();

      const offlineHandler = () => updateConnection(false);

      window.addEventListener("online", onlineHandler);

      window.addEventListener("offline", offlineHandler);

      const interval = setInterval(checkWebConnection, 3000);

      return () => {
        clearInterval(interval);

        window.removeEventListener("online", onlineHandler);

        window.removeEventListener("offline", offlineHandler);
      };
    }

    const unsubscribe = NetInfo.addEventListener((state) => {
      updateConnection(state.isConnected === true);
    });

    return () => unsubscribe();
  }, []);

  const retryConnection = async () => {
    setChecking(true);

    await checkConnection();

    setChecking(false);
  };

  return (
    <Modal visible={!connected} animationType="fade" transparent={false}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.icon}>📡</Text>

          <Text style={styles.title}>No Internet Connection</Text>

          <Text style={styles.description}>
            Please reconnect to the internet to continue using Elite.io
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={retryConnection}
            disabled={checking}
          >
            {checking ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.buttonText}>Retry Connection</Text>
            )}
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

  icon: {
    fontSize: 56,
    textAlign: "center",
    marginBottom: 16,
  },

  title: {
    color: "#FFF",
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 12,
  },

  description: {
    color: "#B5B5B5",
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
    marginBottom: 24,
  },

  button: {
    height: 56,
    backgroundColor: "#FA8112",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
