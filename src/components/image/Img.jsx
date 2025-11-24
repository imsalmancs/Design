import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Img = ({path, imgStyle}) => {
  return (
    <Image source={path} style={imgStyle} />
  )
}

export default Img

const styles = StyleSheet.create({
})