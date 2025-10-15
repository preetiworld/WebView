
import { Video } from 'expo-av';
import React, { useRef, useState } from 'react';
import { Button, StyleSheet, View } from 'react-native';

export default function VideoPlayerScreen() {
  const videoRef = useRef<Video>(null);
  const [status, setStatus] = useState<any>({});

  return (
    <View style={styles.container}>
      <Video
        ref={videoRef}
        style={styles.video}
        source={{ uri: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8' }}
        useNativeControls
        resizeMode="contain"
        onPlaybackStatusUpdate={setStatus}
      />
      <View style={styles.controls}>
        <Button
          title={status.isPlaying ? 'Pause' : 'Play'}
          onPress={() =>
            status.isPlaying ? videoRef.current?.pauseAsync() : videoRef.current?.playAsync()
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center' },
  video: { flex: 1 },
  controls: { backgroundColor: '#111', padding: 10 },
});
