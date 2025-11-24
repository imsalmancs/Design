import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Images, Label } from '../../components'
import Indicators from '../../components/indicators/Indicators'
import { colors, fonts, hp, measures, padding, weight } from '../../data/StyleGuides'
import { useNavigation } from '@react-navigation/native'
import { SCREENS } from '../../data/enums'

const SpyCameraScreen = () => {

    const navigation = useNavigation();

    return (
        <ImageBackground source={require('../../assets/images/MainScreen.png')} style={styles.backgroundImage} >
            <Pressable style={styles.button} onPress={() => navigation.navigate(SCREENS.LOCATION)} >
                <View style={styles.upperView} >
                    <Label labelText={'Spy Camera Feature'} labelStyle={styles.label} />
                    <Images path={require('../../assets/images/SpyCamera.png')}/>
                </View>
                <View style={styles.middleView} ></View>
                <View style={styles.lowerView} >
                    <Label labelText={'In cases of potential harassment, assault, or dangerous situations, discreetly capturing images or videos can serve as valuable evidence for law enforcement or legal proceedings.'} labelStyle={styles.description} />
                    <View style={styles.dotsView} >
                        <Indicators screen={'Camera'} />
                    </View>
                </View>
            </Pressable>
        </ImageBackground>
    )
}

export default SpyCameraScreen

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