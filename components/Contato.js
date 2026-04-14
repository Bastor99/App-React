import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Contato() {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>🛒 Loja Xbox</Text>
      <Text style={styles.item}>Game Pass - R$29,90</Text>
      <Text style={styles.item}>Minecraft - R$99,90</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0e0e0e',
    padding: 20
  },
  texto: {
    color: '#fff',
    fontSize: 20,
    marginBottom: 10
  },
  item: {
    color: '#107C10',
    marginBottom: 5
  }
});