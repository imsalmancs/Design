import { StyleSheet } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { SCREENS } from '../data/enums'
import SplashScreen from '../screens/splashScreen/SplashScreen'
import WelcomeScreen from '../screens/welcomeScreen'
import EmergencyScreen from '../screens/emergencyScreen/EmergencyScreen'
import SpyCameraScreen from '../screens/spyCameraScreen'
import LocationScreen from '../screens/locationScreen'
import LoginScreen from '../screens/loginScreen/LoginScreen'
import SafetyScreen from '../screens/safetyScreen/SafetyScreen'

const Stack = createNativeStackNavigator()

const RootNavigator = () => {
  return (
    <>
        <Stack.Navigator screenOptions={{ headerShown: false }} >
            <Stack.Screen name={SCREENS.SPLASH} component={SplashScreen} />
            <Stack.Screen name={SCREENS.WELCOME} component={WelcomeScreen} />
            <Stack.Screen name={SCREENS.EMERGENCY} component={EmergencyScreen} />
            <Stack.Screen name={SCREENS.SPYCAMERA} component={SpyCameraScreen} />
            <Stack.Screen name={SCREENS.LOCATION} component={LocationScreen} />
            <Stack.Screen name={SCREENS.LOGIN} component={LoginScreen} />
            {/* <Stack.Screen name={SCREENS.HOME} component={HomeScreen} /> */}
            <Stack.Screen name={SCREENS.SAFETY} component={SafetyScreen} />
        </Stack.Navigator>
    </>
  )
};

export default RootNavigator

const styles = StyleSheet.create({})