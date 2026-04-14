import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Detalhes() {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>🔥 Jogos em destaque</Text>
      <Text style={styles.jogo}>Halo Infinite</Text>
      <Text style={styles.jogo}>Forza Horizon 5</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 20
  },
  texto: {
    color: '#fff',
    fontSize: 20,
    marginBottom: 10
  },
  jogo: {
    color: '#107C10',
    fontSize: 16
  }
});