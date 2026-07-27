import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function ArenaScreen() {
  return (
    <view style={styles.container}>
      <Text style={styles.text}>ArenaScreen</Text>
    </view>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
  },
})