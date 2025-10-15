
import * as Notifications from 'expo-notifications';
import { Stack } from 'expo-router';
import { useEffect } from 'react';

export default function Layout() {
  useEffect(() => {
 
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });
  }, []);

  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'WebView' }} />
      <Stack.Screen name="video-player" options={{ title: 'Video Player' }} />
    </Stack>
  );
}
