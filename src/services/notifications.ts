import * as Device from "expo-device";
import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export async function hasNotificationPermission() {
  const settings = await Notifications.getPermissionsAsync();

  return settings.granted;
}

export async function requestNotificationPermission() {
  if (!Device.isDevice) {
    return false;
  }

  const settings = await Notifications.requestPermissionsAsync();

  return settings.granted;
}
