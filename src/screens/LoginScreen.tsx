import { StyleSheet, Text, View, KeyboardAvoidingView, TextInput, Touchable, TouchableOpacity, Alert, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import { isIOS } from '@react-native-firebase/app/dist/module/common'
import { Headericon } from '../svg/icons'
import { s, vs } from 'react-native-size-matters'
import Text_input from '../components/Text_input'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import auth from '@react-native-firebase/auth'
import { showMessage } from 'react-native-flash-message'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import { googleSignIn } from '../Services/GoogleSignIn'
import { useTranslation } from 'react-i18next'



// Yup Validation

// Component Starts From Here
const LoginScreen = () => {
  const navigation = useNavigation();
  const [loader,showloader] = useState(false);
  const { t } = useTranslation();
  const schema = yup.object({
    Email: yup.string().required(t('validation_type_email')).email(),
    Password: yup.string().required(t('validation_type_password')).min(6, t('validation_min_length_6'))
  })

  const { control, reset, handleSubmit } = useForm({
    resolver: yupResolver(schema)
  })

  // Handling Authentication Function using Firebase 

  const OnSubmit = async (data: any) => {
    showloader(true);
    try {
      const userCredentials = await auth().signInWithEmailAndPassword(data.Email, data.Password);
      console.log(userCredentials.user);

      showMessage({
        type: 'success',
        message: t('login_successful'),
        duration: 2000,
        floating: true,
        position: 'bottom',
        textStyle: {
          fontSize: s(12)
        },
        titleStyle: {
          fontWeight: 'bold',
          fontSize: s(12)
        }
      })

    } catch (error: any) {
      let message = '';
      if (error.code === 'auth/user-not-found') {
        message = t('auth_error_user_not_found')
      }
      else if (error.code === 'auth/invalid-credential') {
        message = t('auth_error_invalid_credential')
      }
      else {
        message = t('auth_error_default')
      }
      showMessage({
        type: 'danger',
        message: message,
        position: 'bottom',
        duration: 2000,
        titleStyle: {
          fontSize: s(12),
          fontWeight: 'bold'
        },
        textStyle: {
          fontSize: s(12)
        },
        floating: true
      });
    }
    finally{
      showloader(false)
    }
  }


  return (
    //Safe area container make sure code does not go under the notch

    < SafeAreaView style={styles.container} >
      <KeyboardAvoidingView behavior={isIOS ? 'padding' : 'height'} style={styles.inner}>

        {/* Top Section: Icon + Title */}
        <View style={styles.topsection}>
          {/* App header logo — same SVG used in the chat header */}
          <View style={styles.logoglow}>
            <Headericon stroke={'#fff'} fill={'#fff'} height={50} width={50} />
          </View>
          <Text style={styles.title}>{t('welcome_back')}</Text>
          <Text style={styles.subtitle}>{t('login_continue_chatting')}</Text>
        </View>
        {/* Form Section */}

        <View style={styles.formsection}>
          <Text style={styles.label}>{t('email')}</Text>
          <Text_input name={"Email"} control={control} placeholder={t('enter_email')} keyboardType={'email-address'} />
          <Text style={styles.label}>{t('password')}</Text>
          <Text_input name={"Password"} control={control} placeholder={t('enter_password')} secureTextEntry={true} />
          {/*Forgot password Button*/}
          <TouchableOpacity style={styles.forgotBtn}>
            <Text style={styles.forgotText}>
              {t('forgot_password')}
            </Text>
          </TouchableOpacity>
          {/* Button */}
          <TouchableOpacity style={styles.loginBtn} onPress={handleSubmit(OnSubmit)}>
            <Text style={styles.loginBtnText}>
              {t('login')}
            </Text>
          </TouchableOpacity>
          {/* Go to Signup */}
          <View style={styles.signupRow}>
            <Text style={styles.signupText}>{t('dont_have_account')} </Text>
            <TouchableOpacity onPress={() => navigation.navigate("Signup")} >
              <Text style={styles.signupLink}>{t('sign_up')}</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.googleText}>{t('or_sign_in_google')}</Text>
          <TouchableOpacity style={styles.googlebutton} onPress={async () => {
              showloader(true);
              try { await googleSignIn(); } catch (e) { console.log(e); }
              finally { showloader(false); }
            }}>
            <FontAwesome name='google' size={30} color={'#fff'} />
          </TouchableOpacity>
          <Text style={{color:'#fff',alignSelf:'center',marginTop:vs(3),fontSize:12}}>{t('google')}</Text>
        </View>
      </KeyboardAvoidingView>

      {/* Loader Overlay */}
      {loader && (
        <View style={styles.loaderOverlay}>
          <ActivityIndicator size={'large'} color={'#6c63ff'} />
        </View>
      )}
    </SafeAreaView>
  )
}

export default LoginScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',

  },
  inner: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: s(24)
  },
  topsection: {
    alignItems: 'center',
    marginBottom: s(40)
  },
  logoglow: {
    marginBottom: vs(16),
    shadowColor: '#6c63ff',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 16,
    elevation: 10,
  },
  title: {
    fontSize: s(28),
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: s(6)
  },
  subtitle: {
    fontSize: s(14),
    color: '#aaa'
  },
  formsection: {
    backgroundColor: '#111111',
    borderRadius: s(20),
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: s(0), height: vs(4) },
    shadowOpacity: s(0.3),
    shadowRadius: s(10),
    elevation: 8
  },
  label: {
    color: "#ccc",
    fontSize: s(13),
    marginBottom: vs(6),
    marginTop: vs(10),

  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginTop: vs(10),
  },
  forgotText: {
    color: '#6c63ff',
    fontSize: 13,
  },
  loginBtn: {
    backgroundColor: '#6c63ff',
    borderRadius: s(14),
    paddingVertical: vs(16),
    alignItems: 'center',
    marginTop: vs(24),
    shadowColor: '#6c63ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  loginBtnText: {
    color: '#fff',
    fontSize: s(16),
    fontWeight: 'bold',
    letterSpacing: s(1),

  },
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: vs(20)
  },
  signupText: {
    color: '#aaa',
    fontSize: 14,
  },
  signupLink: {
    color: '#6c63ff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  googlebutton: {
    alignItems: 'center',
    marginTop: vs(12)
  },
  googleText:{
    color:'#aaa',
    alignSelf:'center',
    marginTop:vs(4),
    borderBottomWidth:2,
    borderBottomColor:'grey'
  },
  loaderOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
})