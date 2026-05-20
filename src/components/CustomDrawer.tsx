import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, Alert, Modal } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { DrawerContentComponentProps } from '@react-navigation/drawer'
import auth from '@react-native-firebase/auth'
import { GoogleSignin } from '@react-native-google-signin/google-signin'
import { s, vs } from 'react-native-size-matters'
import AntDesign from 'react-native-vector-icons/AntDesign'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import { useNavigation } from '@react-navigation/native'
import About from '../screens/DrawerScreens/About'
import ModalLanguagechange from './ModalLanguagechange'
import { useTranslation } from 'react-i18next'

const CustomDrawer = (props: DrawerContentComponentProps) => {
  const [finaluserName, setfinalname] = useState('');
  const [model, showmodel] = useState(false);
  const navigation = useNavigation();
  const { t } = useTranslation();
  useEffect(() => {
    const user = auth().currentUser;
    const userName = user?.displayName
    if (userName) {
      setfinalname(userName)
    }

  }, [])
  // Log out function
  const logoutF = async () => {
    try {
      Alert.alert(
        t('logout'),
        t('logout_confirm'),
        [
          { text: t('cancel'), style: "cancel" },
          {
            text: t('logout'), onPress: async () => {
              const UserInfo = await GoogleSignin.getCurrentUser();
              if (UserInfo) {
                await GoogleSignin.signOut();

              }

              await auth().signOut();


            }
          }
        ]
      )
    } catch (error) {

    }

  }
  return (
    // SafeAreaView makes sure content doesn't go under the notch
    <SafeAreaView style={styles.container}>

      {/* ── Profile Section ── */}
      <View style={styles.profileSection}>

        {/* Profile Photo */}
        <View style={styles.photoCircle}>
          <FontAwesome name="user-circle" size={s(76)} color="#9CA3AF" />
          {finaluserName ? (
            <View style={styles.initialBadge}>
              <Text style={styles.initialText}>
                {finaluserName.trim().slice(0, 1).toUpperCase()}
              </Text>
            </View>
          ) : null}
        </View>

        {/* User Name */}
        <Text style={styles.userName}>{finaluserName}</Text>

      </View>

      {/* ── Divider Line ── */}
      <View style={styles.divider} />

      {/* ── Menu Items ── */}

      {/* Change Language Button */}
      <TouchableOpacity style={styles.logoutcontainer} onPress={() => showmodel(true)}>
        <AntDesign name='earth' size={18} color={'white'} style={{ marginLeft: s(3) }} />
        <Text style={styles.logouttext}>{t('change_language')}</Text>
      </TouchableOpacity>
      <Modal visible={model} transparent={true} animationType='slide'>
        <ModalLanguagechange modalValue={showmodel} />
      </Modal>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutcontainer} onPress={logoutF}>
        <AntDesign name='logout' size={18} color={'white'} style={{ marginLeft: s(3) }} />
        <Text style={styles.logouttext}>{t('logout')}</Text>
      </TouchableOpacity>

      {/*About */}
      <TouchableOpacity style={styles.logoutcontainer} onPress={() => props.navigation.navigate("About")} >
        <AntDesign name='database' color={'#ffffff'} size={18} style={{ marginLeft: s(3) }} />
        <Text style={styles.logouttext}>{t('about')}</Text>
      </TouchableOpacity>

    </SafeAreaView>
  )
}

export default CustomDrawer

const styles = StyleSheet.create({
  // The main background of the whole drawer
  container: {
    flex: 1,
    backgroundColor: '#111111',
    paddingHorizontal: s(20),
  },

  // Wraps the photo and name together
  profileSection: {
    alignItems: 'center',   // center everything horizontally
    marginTop: vs(30),
    marginBottom: vs(20),
  },

  // The circle that acts as the profile photo
  photoCircle: {
    width: s(80),
    height: vs(80),
    borderRadius: s(40),           // half of width/height = perfect circle
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1F2937',

  },
  initialBadge: {
    position: 'absolute',
    right: s(-2),
    bottom: s(-2),
    width: s(26),
    height: s(26),
    borderRadius: s(13),
    backgroundColor: '#6c63ff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#111111',
  },
  initialText: {
    color: '#ffffff',
    fontSize: s(13),
    fontWeight: '800',
  },

  // The letter shown inside the photo circle
  photoInitials: {
    color: '#ffffff',
    fontSize: s(32),
    fontWeight: 'bold',
  },

  // The user name text
  userName: {
    color: '#ffffff',
    fontSize: s(15),
    fontWeight: '600',
  },

  // A thin line to separate the profile from the menu items
  divider: {
    height: 1,
    backgroundColor: '#333333',
    marginBottom: vs(10),
  },

  // Each clickable row in the menu
  menuItem: {
    paddingVertical: vs(10),
    paddingHorizontal: s(8),
  },

  // Normal menu item text style
  menuText: {
    color: '#ffffff',
    fontSize: s(14),
  },

  // Logout is red to make it visually stand out
  logoutText: {
    color: '#ff4444',
    fontSize: s(14),
  },
  logoutcontainer: {
    paddingVertical: vs(10),
    paddingHorizontal: s(6.7),
    flexDirection: 'row',
    alignItems: 'center',
  },
  logouttext: {
    color: '#ffffff',
    fontSize: s(14),
    marginLeft: s(10)
  }
})