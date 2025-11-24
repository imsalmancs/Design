import { Dimensions, StyleSheet } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";

export const WIDTH = Dimensions.get('window').width
export const HEIGHT = Dimensions.get('window').height

export { wp, hp }

export const colors = {
    white: '#ffffff',
    black: '#000000',
    pink: '#E49AB0',
    darkPink: '#904C77',
    gray: '#4b4b4bff',
    darkGray: '#2e2e2eff',
}

export const measures = {
    // fullWidth: wp('100%'),
    // fullHeight: hp('100%'),
    fullWidth: '100%',
    fullHeight: '100%',
    LogoWidth: 120,
    LogoHeight: 120,
}

export const fonts = {
    small: 12,
    medium: 16,
    regular: 18,
    large: 20,
    xLarge: 24,
    xxLarge: 34,
}

export const weight = {
    thin: '200',
    medium: '400',
    regular: '600',
    bold: '800',
    xBold: '900',
}

export const gap = {
    small: 4,
    medium: 8, 
    regular: 12,
    large: 16,
    xLarge: 20,
    xxLarge: 30
}

export const padding = {
    small: 4,
    medium: 8, 
    regular: 12,
    large: 16,
    xLarge: 20,
    xxLarge: 30
}

export const radius = {
    small: 4,
    medium: 8, 
    regular: 12,
    large: 16,
    xLarge: 20,
    xxLarge: 30
}

export const border = {
    small: 1,
    medium: 2,
    large: 3,
    xLarge: 4,
}