import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🎮 Xbox Hub</Text>
      <Text style={styles.texto}>Bem-vindo ao universo Xbox</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0e0e0e',
    justifyContent: 'center',
    alignItems: 'center'
  },
  titulo: {
    color: '#107C10',
    fontSize: 28,
    fontWeight: 'bold'
  },
  texto: {
    color: '#fff',
    marginTop: 10
  }
});