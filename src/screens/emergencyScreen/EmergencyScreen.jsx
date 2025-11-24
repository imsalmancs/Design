import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Images, Label } from '../../components'
import Indicators from '../../components/indicators/Indicators'
import { useNavigation } from '@react-navigation/native'
import { colors, fonts, hp, measures, padding, weight } from '../../data/StyleGuides'
import { SCREENS } from '../../data/enums'

const EmergencyScreen = () => {

    const navigation = useNavigation();

    return (
        <ImageBackground source={require('../../assets/images/MainScreen.png')} style={styles.backgroundImage} >
            <Pressable style={styles.buttonStyle} onPress={() => navigation.navigate(SCREENS.SPYCAMERA)} >
                <View style={styles.upperView} >
                    <Label labelText={'Emergency Alert'} labelStyle={styles.labelStyle} />
                    <Images path={require('../../assets/images/Emergency.png')} />
                </View>
                <View style={styles.middleView} ></View>
                <View style={styles.lowerView} >
                    <Label labelText={'Emergency alert functionality can call and send SMS on saved contacts , if stuck in a panic situation'} labelStyle={styles.description} />
                    <View style={styles.dotsView} >
                        <Indicators screen={'Emergency'} />
                    </View>
                </View>
            </Pressable>
        </ImageBackground>
    )
}

export default EmergencyScreen

const styles = StyleSheet.create({
    backgroundImage: {
        width: measures.fullWidth,
        height: measures.fullHeight
    },
    buttonStyle: {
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
    labelStyle: {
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
    }
})