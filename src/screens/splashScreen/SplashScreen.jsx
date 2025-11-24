import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { colors, fonts, measures, weight } from '../../data/StyleGuides'
import { Images, Label } from '../../components';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from '../../data/enums';


const SplashScreen = () => {

  const navigation = useNavigation();

  return (
    <ImageBackground source={require('../../assets/images/SplashScreen.png')} style={styles.backgroundImage} >
      <Pressable style={styles.button} onPress={() => navigation.navigate(SCREENS.WELCOME)} >
        <Images path={require('../../assets/images/AppLogo.png')} imgStyle={styles.image} />
        <Label labelText={'ShiEld'} labelStyle={styles.label} />
      </Pressable>
    </ImageBackground>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
  backgroundImage: {
    width: measures.fullWidth,
    height: measures.fullHeight
  },
  button: {
    width: measures.fullWidth,
    height: measures.fullHeight,
    justifyContent: "center",
    alignItems: 'center'
  },
  image: {
    width: measures.LogoWidth,
    height: measures.LogoHeight,
  },
  label: {
    fontSize: fonts.xLarge,
    fontWeight: weight.medium,
    color: colors.pink
  },
})