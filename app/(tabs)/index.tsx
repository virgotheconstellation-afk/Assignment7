// app/tabs/index.tsx
import React, { useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView from 'react-native-maps';

const INITIAL_REGION = {
  latitude: 35.4676,
  longitude: -97.5164,
  latitudeDelta: 3,
  longitudeDelta: 5,
};

export default function OklahomaMapTab() {
  const mapRef = useRef(null);

  return (
    <View style={styles.container}>
      <MapView
        style={StyleSheet.absoluteFillObject}
        initialRegion={INITIAL_REGION}
        ref={mapRef}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
