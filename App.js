import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  const [url, setUrl] = useState('');
  const [page, setPage] = useState('https://www.google.com');
  const [showBrowser, setShowBrowser] = useState(false);

  const navigate = () => {
    let address = url.trim();
    if (!address) return;
    if (!address.includes('.') || address.includes(' ')) {
      address = 'https://www.google.com/search?q=' + encodeURIComponent(address);
    } else if (!address.startsWith('http://') && !address.startsWith('https://')) {
      address = 'https://' + address;
    }
    setPage(address);
    setUrl(address);
    setShowBrowser(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.logo}>MICHEL BROWSER</Text>
        <Text style={styles.subtitle}>Votre navigation, autrement.</Text>
      </View>
      <View style={styles.search}>
        <TextInput
          style={styles.input}
          placeholder="Rechercher ou saisir une adresse"
          placeholderTextColor="#999"
          value={url}
          onChangeText={setUrl}
          onSubmitEditing={navigate}
          autoCapitalize="none"
          keyboardType="url"
          returnKeyType="go"
        />
        <TouchableOpacity style={styles.button} onPress={navigate}>
          <Text style={styles.buttonText}>GO</Text>
        </TouchableOpacity>
      </View>
      {!showBrowser ? (
        <View style={styles.welcome}>
          <Text style={styles.globe}>🌐</Text>
          <Text style={styles.title}>Bienvenue sur Michel Browser</Text>
          <Text style={styles.description}>Un navigateur pensé pour votre iPhone.</Text>
          <TouchableOpacity style={styles.google} onPress={() => { setUrl('https://www.google.com'); setPage('https://www.google.com'); setShowBrowser(true); }}>
            <Text style={styles.googleText}>Ouvrir Google</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <WebView source={{ uri: page }} style={styles.webview} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#10151F' },
  header: { padding: 22, alignItems: 'center' },
  logo: { color: '#FFFFFF', fontSize: 25, fontWeight: 'bold' },
  subtitle: { color: '#AAB4C3', marginTop: 6 },
  search: { flexDirection: 'row', margin: 14, backgroundColor: '#FFFFFF', borderRadius: 12, padding: 5 },
  input: { flex: 1, padding: 12, color: '#111', fontSize: 14 },
  button: { backgroundColor: '#218C55', padding: 13, borderRadius: 9, justifyContent: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold' },
  welcome: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  globe: { fontSize: 65, marginBottom: 20 },
  title: { color: '#FFFFFF', fontSize: 22, fontWeight: 'bold', textAlign: 'center' },
  description: { color: '#AAB4C3', fontSize: 15, marginTop: 12, textAlign: 'center' },
  google: { backgroundColor: '#218C55', padding: 15, borderRadius: 10, marginTop: 25 },
  googleText: { color: '#FFFFFF', fontWeight: 'bold' },
  webview: { flex: 1, backgroundColor: '#FFFFFF' }
});
