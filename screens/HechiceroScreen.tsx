import { Button, ImageBackground, StyleSheet, Text, TextInput, Alert } from 'react-native'
import React, { useState } from 'react'
import { globalStyles } from '../styles/EstilosGloables'
import { supabase } from '../supabase/Config'

export default function HechiceroScreen() {
  const [id, setId] = useState('')
  const [hechicero, setHechicero] = useState('')
  const [nivel, setNivel] = useState('')
  const [manaMaximo, setManaMaximo] = useState('')
  const [manaActual, setManaActual] = useState('')

  async function crearHechicero() {
    if (!id || !hechicero) {
      Alert.alert('Error', 'Por favor ingresa ID y Nombre');
      return;
    }

    const { error } = await supabase
      .from('hechicero')
      .insert({ 
        id: id,
        nombre: hechicero,
        nivel: Number(nivel) || 1,
        manaMaximo: Number(manaMaximo) || 100,
        manaActual: Number(manaActual) || 100
      })

    if (error) {
      Alert.alert('Error al guardar', error.message);
    } else {
      Alert.alert('¡Éxito!', 'Hechicero guardado correctamente');
      setId('');
      setHechicero('');
      setNivel('');
      setManaMaximo('');
      setManaActual('');
    }
  }

  return (
    <ImageBackground source={require('../assets/images/hechicero1.jpg')} style={globalStyles.container}>
      <Text style={{ fontSize: 20, color: 'white', fontWeight: 'bold', marginBottom: 10 }}>
        Registrar Hechicero
      </Text>

      <TextInput
        placeholder="Ingresar id"
        style={globalStyles.inputHechicero}
        value={id}
        onChangeText={setId}
      />
      <TextInput
        placeholder="Hechicero"
        style={globalStyles.inputHechicero}
        value={hechicero}
        onChangeText={setHechicero}
      />
      <TextInput
        placeholder="Ingresar maná máximo"
        keyboardType="numeric"
        style={globalStyles.inputHechicero}
        value={manaMaximo}
        onChangeText={setManaMaximo}
      />
      <TextInput 
        placeholder='Ingresar maná actual'
        keyboardType="numeric"
        style={globalStyles.inputHechicero}
        value={manaActual}
        onChangeText={setManaActual}
      />
      <TextInput
        placeholder="Ingresar nivel"
        keyboardType="numeric"
        style={globalStyles.inputHechicero}
        value={nivel}
        onChangeText={setNivel}
      />

      <Button title='Guardar' onPress={crearHechicero} />
    </ImageBackground>
  )
}

const styles = StyleSheet.create({})