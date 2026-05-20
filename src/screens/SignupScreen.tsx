import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, Touchable, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Headericon } from '../svg/icons'
import { ms, s, vs } from 'react-native-size-matters'
import { useForm } from 'react-hook-form'
import Text_input from '../components/Text_input'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import auth from '@react-native-firebase/auth';
import { useNavigation } from '@react-navigation/native'
import { showMessage } from 'react-native-flash-message'
import { useTranslation } from 'react-i18next'


const SignupScreen = () => {
  const { t } = useTranslation();
  const schema = yup.object({
    fullname: yup.string().required(t('validation_enter_fullname')),
    password: yup.string().min(6, t('validation_min_six_characters')).required(t('validation_enter_password')),
    email: yup.string().email(t('validation_valid_email')).required(t('validation_enter_email'))
  }).required();

  const navigation = useNavigation();
  const { handleSubmit, control, reset } = useForm(
    {
      resolver: yupResolver(schema)
    }
  );

  // this function runs when user press create account
  // i will also handle the registration of the user using firebase
  const onCreateAccount = async (data) => {
    try {
      const userCredtential = await auth().createUserWithEmailAndPassword(data.email, data.password);
      console.log("User details are ", userCredtential.user.uid);
      await userCredtential.user.updateProfile({
        displayName: data.fullname,
      })
      await userCredtential.user.reload();
      Alert.alert(t('done'));
      reset();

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
      console.log(error);
      let message = '';
      if (error.code === 'auth/email-already-in-use') {
        message = 'Email already exist';
      }
      else if (error.code === 'auth/invalid-email') {
        message = "Invalid email";
      }
      else if (error.code === 'auth/weak-password') {
        message = 'Weak Password';
      }
      else {
        message = "Something went wrong"
      }
      if (error.code === 'auth/email-already-in-use') message = t('auth_email_already_exist');
      else if (error.code === 'auth/invalid-email') message = t('auth_invalid_email');
      else if (error.code === 'auth/weak-password') message = t('auth_weak_password');
      else message = t('auth_something_wrong');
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


  }
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.inner}>

          {/* Top Section: Icon + Title */}
          <View style={styles.topSection} >
            <View style={styles.logoglow}>
              <Headericon height={s(50)} width={s(50)} fill={'#fff'} stroke={'#fff'} />
            </View>
            <Text style={styles.title}>
              {t('create_account')}
            </Text>
            <Text style={styles.subtitle}>{t('join_start_chatting')}</Text>
          </View>

          {/* Form Section */}
          <View style={styles.formSection}>
            <Text style={styles.label}>
              {t('full_name')}
            </Text>
            <Text_input name='fullname' control={control} placeholder={t('enter_name')} />
            <Text style={styles.label} >{t('email')}</Text>

            <Text_input name='email' control={control} placeholder={t('enter_email')} keyboardType={'email-address'} />
            <Text style={styles.label}>
              {t('password')}
            </Text>
            <Text_input name='password' control={control} placeholder={t('create_password')} />
          </View>
          {/* Sign Up button */}
          <TouchableOpacity style={styles.signupBtn} onPress={handleSubmit(onCreateAccount)} >
            <Text style={styles.signupBtnText}>{t('create_account')}</Text>
          </TouchableOpacity>
          {/* Go back to Login */}
          <View style={styles.loginRow}>
            <Text style={styles.loginText}>
              {t('already_have_account')}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')} >
              <Text style={styles.loginLink}>{t('log_in')}</Text>
            </TouchableOpacity>
          </View>


        </ScrollView>
      </KeyboardAvoidingView>

    </SafeAreaView>
  )
}

export default SignupScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000'
  },
  inner: {
    justifyContent: 'center',
    paddingHorizontal: s(24),
    paddingVertical: s(40),
  },
  logoglow: {
    marginBottom: vs(16),
    shadowColor: '#6c63ff',
    shadowOffset: { width: s(0), height: vs(8) },
    shadowOpacity: 0.6,
    shadowRadius: s(16),
    elevation: s(10),
  },
  title: {
    fontSize: s(28),
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: vs(6),
  },
  subtitle: {
    fontSize: s(14),
    color: '#aaa',
  },
  topSection: {
    alignItems: 'center',
    marginBottom: vs(32)
  },
  formSection: {
    backgroundColor: '#111111',
    padding: vs(24),
    borderRadius: s(20),
    shadowColor: '#000',
    shadowOffset: { width: s(0), height: vs(4) },
    shadowOpacity: 0.3,
    shadowRadius: s(10),
    elevation: s(8),
  },
  label: {
    color: '#ccc', fontSize: s(13),
    marginBottom: vs(6),
    marginTop: vs(10),
  },
  signupBtn: {
    backgroundColor: '#6c63ff',
    borderRadius: s(14),
    paddingVertical: vs(16),
    alignItems: 'center',
    marginTop: vs(28),
    shadowColor: '#6c63ff',
    shadowOffset: { width: s(0), height: vs(6) },
    shadowOpacity: 0.4,
    shadowRadius: vs(10),
    elevation: s(8),
  },
  signupBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  loginText: {
    color: '#aaa',
    fontSize: ms(14),
  },
  loginLink: {
    color: '#6c63ff',
    fontSize: ms(14),
    fontWeight: 'bold',
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: vs(20),
  }
})