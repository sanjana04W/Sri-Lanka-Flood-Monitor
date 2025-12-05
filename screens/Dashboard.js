import React from 'react';
import { View, Text, StyleSheet, ScrollView, Button } from 'react-native';
import StatCard from '../components/StatCard';
import { sampleStats } from '../services/sampleData';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width - 32;

export default function Dashboard({ navigation }) {
  const stats = sampleStats();
  return (
    <ScrollView style={styles.container} contentContainerStyle={{padding:16}}>
      <Text style={styles.title}>Sri Lanka Flood Monitor</Text>
      <View style={styles.statsRow}>
        <StatCard label="Active Alerts" value={stats.activeAlerts} />
        <StatCard label="Affected Districts" value={stats.affectedDistricts} />
      </View>
      <View style={styles.chartCard}>
        <Text style={styles.cardTitle}>Flood Incidents (Last 7 days)</Text>
        <LineChart
          data={{
            labels: stats.trend.labels,
            datasets: [{ data: stats.trend.data }]
          }}
          width={screenWidth}
          height={220}
          chartConfig={{
            backgroundGradientFrom: '#ffffff',
            backgroundGradientTo: '#ffffff',
            decimalPlaces: 0,
            propsForDots: { r: '4' },
            color: (opacity = 1) => `rgba(34, 87, 146, ${opacity})`
          }}
          style={{ borderRadius: 12 }}
        />
      </View>
      <View style={{marginTop:16}}>
        <Button title="Open Map" onPress={() => navigation.navigate('Map')} />
      </View>
      <View style={{marginTop:8}}>
        <Button title="View Incidents" onPress={() => navigation.navigate('Incidents')} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor:'#f6f8fb' },
  title: { fontSize:20, fontWeight:'700', marginBottom:12 },
  statsRow: { flexDirection:'row', justifyContent:'space-between' },
  chartCard: { marginTop:12, backgroundColor:'#fff', padding:12, borderRadius:12, shadowColor:'#000', elevation:2 },
  cardTitle: { fontWeight:'600', marginBottom:6 }
});
