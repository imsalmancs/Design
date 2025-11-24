import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { colors, measures } from '../../data/StyleGuides'

const Indicators = ({ screen }) => {
    return (
        <View style={{ flexDirection: 'row', gap: 12, }} >
            <View style={{ width: 18, height: 18, borderRadius: 15, backgroundColor: screen == 'Welcome' ? colors.darkPink : colors.white }} ></View>
            <View style={{ width: 18, height: 18, borderRadius: 15, backgroundColor: screen == 'Emergency' ? colors.darkPink : colors.white }} ></View>
            <View style={{ width: 18, height: 18, borderRadius: 15, backgroundColor: screen == 'Camera' ? colors.darkPink : colors.white }} ></View>
            <View style={{ width: 18, height: 18, borderRadius: 15, backgroundColor: screen == 'Location' ? colors.darkPink : colors.white }} ></View>
        </View>
    )
}

export default Indicators

const styles = StyleSheet.create({})