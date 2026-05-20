import { StyleSheet, View } from 'react-native'
import React from 'react'
import { Headericon } from '../svg/icons'
import { s, vs } from 'react-native-size-matters'
import { colors } from '../styles/colors'
import { Is_android } from '../constants/platform'

// AppHeader only shows the app logo/icon — no menu button here
const AppHeader = () => {
  return (
    <View style={styles.container}>
      {/* App logo / icon */}
      <Headericon  style={{marginLeft:-s(35)}}stroke={"#fff"} fill={"#fff"} height={s(26)} width={s(26)} />
    </View>
  )
}

export default AppHeader

const styles = StyleSheet.create({
  container: {
    flex: 1,                    // takes remaining space after the menu icon
    alignItems: 'center',       // center the logo
    justifyContent: 'center',
    paddingVertical: vs(12),
    paddingTop: Is_android ? vs(12) : vs(12),
    backgroundColor: colors.black,
  
  },
})