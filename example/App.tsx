import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, Pressable } from 'react-native';
import { useNetworkTraffic } from 'expo-network-traffic';
import { useTrafficSimulator } from './hooks/use-traffic-simulator';
import { useState } from 'react';

export default function App() {
  const [enabled, setEnabled] = useState(true);
  
  const { 
    downStr, 
    upStr, 
    totalDown, 
    totalUp,
    clearTotal
  } = useNetworkTraffic({ interval: 2000, enabled, autoClearTotal: true }); 

  // Hook simulator
  const { 
    startDownload, 
    startUpload, 
    stopAll, 
    isDownloading, 
    isUploading 
  } = useTrafficSimulator();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.header}>📡 Network Monitor</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Download ⬇️</Text>
          <Text style={[styles.value, { color: '#007AFF' }]}>{downStr}</Text>
          <Text style={styles.subValue}>Total: {(totalDown / 1024 / 1024).toFixed(1)} MB</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Upload ⬆️</Text>
          <Text style={[styles.value, { color: '#34C759' }]}>{upStr}</Text>
          <Text style={styles.subValue}>Total: {(totalUp / 1024 / 1024).toFixed(1)} MB</Text>
        </View>

        <View style={styles.buttonContainer}>
          <Text style={styles.sectionTitle}>Auto-clear totals test</Text>
          <Text style={styles.helperText}>
            {`enabled: ${enabled ? 'true' : 'false'} · autoClearTotal: true`}
          </Text>
          <Text style={styles.helperText}>
            Toggle enabled OFF → ON to verify totals reset automatically.
          </Text>

          <View style={styles.row}>
            <Pressable
              style={({ pressed }) => [styles.btn, styles.btnSecondary, pressed && styles.btnPressed]}
              onPress={() => setEnabled((v) => !v)}
            >
              <Text style={styles.btnText}>{enabled ? 'Disable hook' : 'Enable hook'}</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [styles.btn, pressed && styles.btnPressed]}
              onPress={clearTotal}
            >
              <Text style={styles.btnText}>Clear totals</Text>
            </Pressable>
          </View>

          <Text style={[styles.sectionTitle, { marginTop: 18 }]}>🛠 Traffic Simulator</Text>

          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.btn, isDownloading && styles.btnActive]}
              onPress={startDownload}
              disabled={isDownloading || isUploading}
            >
              <Text style={styles.btnText}>{isDownloading ? '🔥 Downloading...' : 'Test Download'}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.btn, isUploading && styles.btnActive]}
              onPress={startUpload}
              disabled={isDownloading || isUploading}
            >
              <Text style={styles.btnText}>{isUploading ? '🚀 Uploading...' : 'Test Upload'}</Text>
            </TouchableOpacity>
          </View>

          {(isDownloading || isUploading) && (
            <TouchableOpacity style={[styles.btn, styles.btnStop]} onPress={stopAll}>
              <Text style={styles.btnText}> STOP TEST</Text>
            </TouchableOpacity>
          )}
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f7' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  header: { fontSize: 22, fontWeight: '800', marginBottom: 20, color: '#1c1c1e' },
  
  // Card styles
  card: {
    backgroundColor: 'white', width: '100%', padding: 15, borderRadius: 12, marginBottom: 15,
    alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, elevation: 2
  },
  label: { fontSize: 14, color: '#8e8e93', fontWeight: '600', textTransform: 'uppercase' },
  value: { fontSize: 28, fontWeight: 'bold', marginVertical: 4 },
  subValue: { fontSize: 12, color: '#aeaeb2' },

  // Button styles
  buttonContainer: { width: '100%', marginTop: 20, paddingTop: 20, borderTopWidth: 1, borderTopColor: '#e5e5ea' },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8, color: '#3a3a3c', textAlign: 'center' },
  helperText: { fontSize: 12, color: '#6b6b70', textAlign: 'center', marginBottom: 6 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 10, marginBottom: 10 },
  btn: {
    flex: 1,
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    opacity: 1,
  },
  btnSecondary: { backgroundColor: '#8e8e93' },
  btnPressed: { opacity: 0.75 },
  btnActive: { backgroundColor: '#5856D6' },
  btnStop: { backgroundColor: '#FF3B30', width: '100%' },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 14 }
});