import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const Button = ({btnText, btnStyle, action, btnTextStyle }) => {
  return (
    <TouchableOpacity style={btnStyle} onPress={action} >
      <Text style={btnTextStyle} >
        {btnText}
      </Text>
    </TouchableOpacity>
  )
}

export default Button

const styles = StyleSheet.create({})