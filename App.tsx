import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.p}>Shree 5</Text>
      <Text style={styles.h1}>Gyan Sarthi</Text>
      <Text style={styles.h2}>Anchal Koshta</Text>
      <Text style={styles.p}>Knowledge to Prosperity, Built for the World</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d1349',
    alignItems: 'center',
    justifyContent: 'center',
  },
  h1: {
    fontSize: 32,
    fontWeight:'bold',
    color:"lightgreen"
  },
  h2: {
    fontSize: 28,
    fontWeight:'bold',
    color:"white"
  },
  p: {
    
    color:"orange"
  }
});
