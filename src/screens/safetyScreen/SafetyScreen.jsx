import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { border, colors, fonts, hp, measures, padding, radius, weight } from '../../data/StyleGuides'
import { Button, Images, Label } from '../../components'

const SafetyScreen = () => {
    return (
        <View style={styles.mainView} >
            <View>
                <Images path={require('../../assets/images/Shield.png')} imgStyle={styles.image} />
            </View>
            <View style={styles.descriptionsView} >
                <Label labelText={'Self Protection Tips'} labelStyle={styles.label} />
                <View style={styles.labelsView} >
                    <Label labelText={`Always be ware of your surroundings and trust your instincts.`} labelStyle={styles.description} />
                    <Label labelText={`Keep your phone charged and easily accessible.`} labelStyle={styles.description} />
                    <Label labelText={`Share your location with a trusted friend or family member.`} labelStyle={styles.description} />
                    <Label labelText={`Carry a personal safety alarm or whistle.`} labelStyle={styles.description} />
                    <Label labelText={`Learn basic self-defense techniques.`} labelStyle={styles.description} />
                    <Label labelText={`Avoid sharing personal information with strangers.`} labelStyle={styles.description} />
                    <Label labelText={`Stay alert when using public transportation.`} labelStyle={styles.description} />
                </View>
                <Button btnText={'ACCESS CONTACTS'} btnTextStyle={styles.btnTxt} btnStyle={styles.btnStyle} />
            </View>
        </View>
    )
}

export default SafetyScreen

const styles = StyleSheet.create({
    mainView: {
        padding: padding.regular,
        backgroundColor: colors.white,
        flex: 1, alignItems: "center"
    },
    image: {
        // width: measures.LogoWidth, 
        // height: measures.LogoHeight, 
    },
    labelsView:{ 
        width: measures.fullWidth, 
        marginTop: hp('2%'), 
        gap: hp('1%') 
    },
    label: {
        fontSize: fonts.xLarge,
        color: colors.darkGray,
        fontWeight: weight.medium,
        marginTop: hp('2%'),
    },
    descriptionsView:{
        alignItems: 'center'
    },
    description: {
        color: colors.gray,
        fontSize: fonts.large
    },
    btnTxt: {
        fontSize: fonts.large,
        fontWeight: weight.medium
    },
    btnStyle: {
        borderWidth: border.medium,
        borderColor: colors.darkPink,
        borderRadius: radius.xxLarge,
        padding: padding.medium,
        marginTop: hp('2%')
    },
})