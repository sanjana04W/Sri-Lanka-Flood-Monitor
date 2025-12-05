import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { sampleIncidents } from '../services/sampleData';

export default function Incidents() {
  const incidents = sampleIncidents();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recent Incidents</Text>
      <FlatList
        data={incidents}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => (
          <View style={styles.item}>
            <Text style={styles.itemTitle}>{item.location} — {item.severity}</Text>
            <Text>{item.description}</Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:16, backgroundColor:'#f6f8fb' },
  title: { fontSize:18, fontWeight:'700', marginBottom:12 },
  item: { backgroundColor:'#fff', padding:12, borderRadius:10, marginBottom:10 },
  itemTitle: { fontWeight:'700' },
  time: { marginTop:6, color:'#666', fontSize:12 }
});
