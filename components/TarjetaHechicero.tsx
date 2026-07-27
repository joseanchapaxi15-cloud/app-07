import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Hechicero } from '../styles/tipo';

interface Props {
  datos: Hechicero;
}

export default function TarjetaHechicero({ datos }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.nombre}>{datos.nombre}</Text>
      <Text style={styles.texto}>ID: {datos.id}</Text>
      <Text style={styles.texto}>Nivel: {datos.nivel}</Text>
      <Text style={styles.texto}>
        Maná: {datos.manaActual} / {datos.manaMaximo}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    width: 250,
    elevation: 3, // Sombra para Android
    shadowColor: '#000', // Sombra para iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#485685',
    marginBottom: 5,
  },
  texto: {
    fontSize: 14,
    color: '#333',
  },
});