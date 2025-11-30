import { useNavigation } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, {
    Marker,
    PROVIDER_GOOGLE,
    Region,
} from 'react-native-maps';

// Import your new markers list
import { markers } from './markers';

const INITIAL_REGION = {
  latitude: 35.2080,     // OU Norman center
  longitude: -97.4457,
  latitudeDelta: 0.02,
  longitudeDelta: 0.02,
};

export default function App() {
  const navigation = useNavigation();
  const mapRef = useRef<MapView | null>(null);

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={focusMap}>
          <View style={{ padding: 10 }}>
            <Text>Focus</Text>
          </View>
        </TouchableOpacity>
      ),
    });
  }, []);

  const focusMap = () => {
    if (!mapRef.current) return;

    // Zoom to show all 4 markers
    mapRef.current.fitToCoordinates(
      markers.map((m) => ({
        latitude: m.latitude,
        longitude: m.longitude,
      })),
      {
        edgePadding: { top: 80, right: 80, bottom: 80, left: 80 },
        animated: true,
      }
    );
  };

  const onRegionChange = (region: Region) => {
    console.log(region);
  };

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={StyleSheet.absoluteFillObject}
        provider={PROVIDER_GOOGLE}
        initialRegion={INITIAL_REGION}
        showsUserLocation
        showsMyLocationButton
        ref={mapRef}
        onRegionChangeComplete={onRegionChange}
      >
        {markers.map((place) => (
          <Marker
            key={place.title}
            coordinate={{
              latitude: place.latitude,
              longitude: place.longitude,
            }}
            title={place.title}
          />
        ))}
      </MapView>
    </View>
  );
}

