import { StyleSheet, Text, View, ImageBackground, TouchableOpacity } from 'react-native'
import React, { useEffect,  useState } from 'react'
import { globalStyles } from '../styles/EstilosGloables'
import { supabase } from '../supabase/Config'
import { FlatList } from 'react-native-gesture-handler'
import TarjetaHechicero from '../components/TarjetaHechicero'
import { Hechicero } from '../styles/tipo'

export default function ListaHechicerosScreen() {

const [hechicero, setHechicero]=useState<Hechicero[]>([])

useEffect(()=>{
  leerhechicero()
},[])

  async function leerhechicero(){
const { data, error } = await supabase
  .from('hechicero')
  .select()
  setHechicero(data as Hechicero[]);

}




  return (
    <ImageBackground source={require('../assets/images/hechicero3.jpg')} style={ globalStyles.container }>
      <Text>ListaHechicerosScreen</Text>
     
 <FlatList 
    data={hechicero}
    renderItem={({item})=><TarjetaHechicero datos={item}/>}
    />
  
  


    </ImageBackground>
  )
}

const styles = StyleSheet.create({})