import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Perfil() {
  return (
    <View style={styles.container}>
      <Text style={styles.nome}>👤 Vitor Gamer</Text>
      <Text style={styles.info}>Gamerscore: 15200</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center'
  },
  nome: {
    color: '#fff',
    fontSize: 22
  },
  info: {
    color: '#107C10',
    marginTop: 10
  }
});