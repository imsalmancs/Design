import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Button, Images, Label } from '../../components'
import { border, colors, fonts, hp, measures, padding, radius, weight } from '../../data/StyleGuides'
import Input from '../../components/input/Input'
import { useNavigation } from '@react-navigation/native'
import { SCREENS } from '../../data/enums'

const LoginScreen = () => {

    const navigation = useNavigation();

    return (
        <View style={styles.mainView} >
            <View>
                <Images path={require('../../assets/images/AppLogo.png')} imgStyle={styles.image} />
            </View>
            <View style={styles.inputsView} >
                <Label labelText={'Login'} labelStyle={styles.label} />
                <Input placeholderText={'Email'} placeholderStyle={styles.emailInput} placeholderTextColor={colors.gray} />
                <Input placeholderText={'Password'} secure={true} placeholderStyle={styles.passwordInput} placeholderTextColor={colors.gray} />
                <Button btnText={'LOGIN'} btnTextStyle={styles.btnTxt} btnStyle={styles.btnsStyle} action={()=> navigation.navigate(SCREENS.SAFETY) } />
                <View style={styles.accountView} >
                    <Label labelText={`Don't have an account? `} labelStyle={styles.notAccount} />
                    <Pressable>
                        <Label labelText={`Sign Up`} labelStyle={styles.singUpBtn} />
                    </Pressable>
                </View>
            </View>
        </View>
    )
}

export default LoginScreen

const styles = StyleSheet.create({
    mainView: { 
        padding: padding.regular, 
        backgroundColor: colors.white, 
        flex: 1, alignItems: "center" 
    },
    image: { 
        width: measures.LogoWidth, 
        height: measures.LogoHeight, 
    },
    inputsView: { 
        width: measures.fullWidth, 
        marginTop: hp('3%'), 
        alignItems: 'center' 
    },
    label: { 
        fontSize: fonts.xxLarge, 
        color: colors.darkPink, 
        fontWeight: weight.medium, 
    },
    emailInput: { 
        borderWidth: border.medium, 
        width: measures.fullWidth, 
        borderRadius: radius.xxLarge, 
        paddingHorizontal: padding.regular, 
        fontSize: fonts.medium, 
        borderColor: colors.darkPink, 
        fontWeight: weight.medium, 
        marginTop: hp('2%'), 
        color: colors.gray, 
    },
    passwordInput: { 
        borderWidth: border.medium, 
        width: measures.fullWidth, 
        borderRadius: radius.xxLarge, 
        paddingHorizontal: padding.regular, 
        fontSize: fonts.medium, 
        borderColor: colors.darkPink, 
        fontWeight: weight.medium, 
        marginTop: hp('2%'), 
        color: colors.gray, 
    },
    btnTxt: { 
        fontSize: fonts.xLarge, 
        color: colors.white 
    },
    btnsStyle: { 
        backgroundColor: colors.pink, 
        width: measures.fullWidth,
        padding: padding.medium, 
        borderRadius: radius.xxLarge, 
        justifyContent: 'center', 
        alignItems: 'center', 
        marginTop: hp('3%') 
    },
    accountView: { 
        flexDirection: 'row', 
        marginTop: hp('1%') 
    },
    notAccount: { 
        color: colors.darkPink, 
        fontSize: fonts.medium 
    },
    singUpBtn: { 
        color: colors.darkPink, 
        fontSize: fonts.medium, 
        fontWeight: weight.regular 
    },
})