import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import Cameragallery from './src/lessons/Cameragallery'
import BootSplash from "react-native-bootsplash";
import Entypo from 'react-native-vector-icons/Entypo'
import Cart from './src/svg/icons';
import './ReactotronConfig';
import ChatAppScreen from './src/screens/ChatAppScreen';
import { SafeAreaView } from 'react-native-safe-area-context';
import SignupScreen from './src/screens/SignupScreen';
import LoginScreen from './src/screens/LoginScreen';
import { NavigationContainer } from '@react-navigation/native';
import { AuthNavigationstack } from './src/Navigation/AuthNavigationstack';
import FlashMessage from 'react-native-flash-message'
import { MainnavigationStack } from './src/Navigation/MainnavigationStack';
import { I18nextProvider } from 'react-i18next';
import i18n from './src/Localization/i18';
import { GoogleSignin } from '@react-native-google-signin/google-signin';


const App = () => {
  
    useEffect(() => {
      GoogleSignin.configure({
        webClientId:
          '186306395341-36c7pgtq5usl8ccah7j5dpkbi0abgoha.apps.googleusercontent.com',
      });
    }, []);

  useEffect(() => {
    const init = async () => {
      // …do multiple sync or async tasks
    };

    init().finally(async () => {
      await BootSplash.hide({ fade: true });
      console.log("BootSplash has been hidden successfully");
    });
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      <NavigationContainer>
        <MainnavigationStack />
        <FlashMessage position={'center'} />
      </NavigationContainer>
    </I18nextProvider>
  )
}

export default App

const styles = StyleSheet.create({
})