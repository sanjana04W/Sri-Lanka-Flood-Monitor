import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StatCard({ label, value }) {
  return (
    <View style={styles.card}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor:'#fff', padding:12, borderRadius:10, width:'48%', alignItems:'center' },
  value: { fontSize:20, fontWeight:'700', color:'#224f94' },
  label: { fontSize:12, color:'#666', marginTop:6 }
});
