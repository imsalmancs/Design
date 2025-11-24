import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Label = ({ labelText, labelStyle }) => {
  return (
      <Text style={labelStyle} >{labelText}</Text>
  )
}

export default Label

const styles = StyleSheet.create({})