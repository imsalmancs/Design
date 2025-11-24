import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Images, Label } from '../../components'
import { useNavigation } from '@react-navigation/native'
import { colors, fonts, hp, measures, padding, weight } from '../../data/StyleGuides'
import Indicators from '../../components/indicators/Indicators'
import { SCREENS } from '../../data/enums'

const WelcomeScreen = () => {

    const navigation = useNavigation();

    return (
        <ImageBackground source={require('../../assets/images/MainScreen.png')} style={styles.backgroundImage} >
            <Pressable style={styles.button} onPress={() => navigation.navigate(SCREENS.EMERGENCY)} >
                    <View style={styles.upperView} >
                        <Label labelText={'Welcome'} labelStyle={styles.label} />
                        <Images path={require('../../assets/images/Welcome.png')}/>
                    </View>
                    <View style={styles.middleView} ></View>
                    <View style={styles.lowerView} >
                        <Label labelText={'ShiEld is all about women safety. This app is designed to ensure your safety, at all times. Stay positive with us'} labelStyle={styles.description} />
                        <View style={styles.dotsView} >
                            <Indicators screen={'Welcome'} />
                        </View>
                    </View>
            </Pressable>
        </ImageBackground>
    )
}

export default WelcomeScreen

const styles = StyleSheet.create({
    backgroundImage: { 
        width: measures.fullWidth, 
        height: measures.fullHeight 
    },
    button: { 
        width: measures.fullWidth, 
        height: measures.fullHeight, 
        justifyContent: "center", 
        alignItems: 'center', 
        padding: padding.xLarge, 
        gap: hp('8%') 
    },
    upperView: { 
        flex: 2, 
        justifyContent: 'center', 
        alignItems: 'center',
    },
    label: { 
        fontSize: fonts.xxLarge, 
        fontWeight: weight.medium, 
        color: colors.darkPink 
    },
    middleView: { 
        flex: 1 
    },
    lowerView: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center', 
        paddingVertical: padding.xLarge, 
        justifyContent: 'space-between', 
        width: measures.fullWidth 
    },
    description: { 
        fontSize: fonts.large, 
        fontWeight: weight.medium, 
        color: colors.darkPink, 
        textAlign: 'center' 
    },
    dotsView: { 
        width: measures.fullWidth, 
        alignItems: 'flex-end' 
    },
})