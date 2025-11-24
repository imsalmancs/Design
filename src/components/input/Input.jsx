import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'

const Input = ({placeholderText, placeholderStyle, secure,placeholderTextColor }) => {
  return (
    <TextInput placeholder={placeholderText} style={placeholderStyle} secureTextEntry={secure} placeholderTextColor={placeholderTextColor}/>
  )
}

export default Input

const styles = StyleSheet.create({})