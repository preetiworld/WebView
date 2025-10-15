
import * as Notifications from 'expo-notifications';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Button, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';


Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function WebViewScreen() {
  const router = useRouter();
  const webviewRef = useRef(null);

  useEffect(() => {
    (async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        alert('Please allow notifications.');
      }
    })();
  }, []);

  const sendNotification = async (message: string) => {
    await Notifications.scheduleNotificationAsync({
      content: { title: 'Expo Notification', body: message },
      trigger: { seconds: 3 }, 
    });
  };

  return (
    <View style={styles.container}>
      <WebView
        ref={webviewRef}
        source={{ uri: 'https://expo.dev' }}
        style={styles.webview}
        onLoadEnd={() => sendNotification('WebView finished loading!')}
      />

      <View style={styles.buttons}>
        <Button title="Notify 1" onPress={() => sendNotification('Hello from Notification 1!')} />
        <View style={{ height: 10 }} />
        <Button title="Notify 2" onPress={() => sendNotification('This is another notification!')} />
        <View style={{ height: 10 }} />
        <Button title="Go to Video Player" onPress={() => router.push('/videoplayer')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  webview: { flex: 1 },
  buttons: { padding: 16, backgroundColor: '#fff' },
});
