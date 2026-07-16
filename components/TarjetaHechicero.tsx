import { StyleSheet, Text, Touchable, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { supabase } from '../supabase/Config'
import { Hechicero, Hechizo } from '../styles/tipo'

export default function TarjetaHechicero(props : {datos:Hechicero}) {
let hechicero = props.datos
const [hechizos , setHechizos] = useState<Hechizo[]>([])


async function leerHechizo(idHechicero: string) {
    const{data , error}= await supabase 
    .from('hechizo')
    .select()
    .eq('idHechicero', idHechicero)

    setHechizos(data as Hechizo[]);
}
  return (
    <TouchableOpacity>
        <Text >{hechicero.nombre}</Text>
        <Text >{hechicero.nivel}</Text>
        <Text >{hechicero.manaMaximo}</Text>
        <Text >{hechicero.manaActual}</Text>
    </TouchableOpacity>
   
  )
  
}

const styles = StyleSheet.create({})