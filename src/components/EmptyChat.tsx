import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { s, vs } from 'react-native-size-matters'
import { Headericon } from '../svg/icons'
import { useTranslation } from 'react-i18next'

const EmptyChat = () => {
  const { t } = useTranslation();
  return (
    <View style={styles.container}>
      {/* App logo */}
      <Headericon stroke={"#fff"} fill={"#fff"} height={vs(60)} width={s(50)} />

      {/* Title */}
      <Text style={styles.title}>{t('hello_ai')}</Text>

      {/* Subtitle / hint */}
      <Text style={styles.subtitle}>{t('ask_me_anything')}</Text>
    </View>
  )
}

export default EmptyChat

const styles = StyleSheet.create({
    container:{
        alignItems:'center',
        flex:1,
        paddingHorizontal:s(20),
        paddingTop:vs(120),
    },
    title:{
        fontSize:s(22),
        fontWeight:'bold',
        color:'#ffffff',
        marginTop:vs(16),
        marginBottom:vs(8),
        letterSpacing: 1,
    },
    subtitle:{
        fontSize:s(13),
        color:'#888888',
        textAlign:'center',
        lineHeight: s(20),
    }
})