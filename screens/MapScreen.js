import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// NOTE: This is a placeholder. To show an interactive map, install and configure react-native-maps
// and provide Google Maps keys (for Android/iOS) or use an online tile provider.

export default function MapScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Map (Placeholder)</Text>
      <Text>This screen is a placeholder for flood markers and affected areas.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, alignItems:'center', justifyContent:'center', padding:16 },
  title: { fontSize:18, fontWeight:'700', marginBottom:8 }
});
