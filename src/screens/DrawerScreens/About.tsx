import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity, Linking, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import AntDesign from 'react-native-vector-icons/AntDesign'
import { s, vs } from 'react-native-size-matters'
import { useTranslation } from 'react-i18next'
import { Headericon } from '../../svg/icons'
import { useNavigation } from '@react-navigation/native'

const About = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();

  const openLink = (url: string) => {
    Linking.openURL(url)
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* ── Back Button ── */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('Home' as never)}>
          <AntDesign name="arrowleft" size={s(20)} color="#FFFFFF" />
        </TouchableOpacity>

        {/* ── Hero / App Info ── */}
        <View style={styles.heroCard}>
          <View style={styles.logoWrapper}>
            <Headericon
              fill="#FFFFFF"
              stroke="#FFFFFF"
              width={s(44)}
              height={s(44)}
            />
          </View>
          <Text style={styles.appName}>{t('about_app_name')}</Text>
          <View style={styles.versionBadge}>
            <Text style={styles.versionText}>{t('version')}</Text>
          </View>
        </View>

        {/* ── Description ── */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <AntDesign name="infocirlceo" size={s(15)} color="#888888" />
            <Text style={styles.sectionTitle}>{t('about_app')}</Text>
          </View>
          <View style={styles.divider} />
          <Text style={styles.description}>{t('about_description')}</Text>
        </View>

        {/* ── Developer Info ── */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <AntDesign name="user" size={s(15)} color="#888888" />
            <Text style={styles.sectionTitle}>{t('developer')}</Text>
          </View>
          <View style={styles.divider} />
          <Text style={styles.description}>
            {t('developer_name')}{'\n'}
            <Text style={styles.role}>{t('developer_role')}</Text>
          </Text>
        </View>

        {/* ── Links Section ── */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <AntDesign name="link" size={s(15)} color="#888888" />
            <Text style={styles.sectionTitle}>{t('connect')}</Text>
          </View>
          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.linkRow}
            activeOpacity={0.7}
            onPress={() => openLink('https://github.com/Amitrana628')}
          >
            <View style={styles.linkIconBox}>
              <AntDesign name="github" size={s(18)} color="#FFFFFF" />
            </View>
            <Text style={styles.linkText}>{t('github')}</Text>
            <AntDesign name="right" size={s(12)} color="#444444" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.linkRow}
            activeOpacity={0.7}
            onPress={() => openLink('mailto:ramit1549@gmail.com')}
          >
            <View style={styles.linkIconBox}>
              <AntDesign name="mail" size={s(18)} color="#FFFFFF" />
            </View>
            <Text style={styles.linkText}>{t('email')}</Text>
            <AntDesign name="right" size={s(12)} color="#444444" />
          </TouchableOpacity>
        </View>

      
       

      </ScrollView>
    </SafeAreaView>
  )
}

export default About

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  backButton: {
    alignSelf: 'flex-start',
    padding: s(8),
    marginBottom: vs(4),
  },
  scroll: {
    paddingHorizontal: s(16),
    paddingBottom: vs(30),
  },

  // ── Hero card ──
  heroCard: {
    alignItems: 'center',
    marginTop: vs(24),
    marginBottom: vs(8),
  },
  logoWrapper: {
    width: s(88),
    height: s(88),
    borderRadius: s(24),
    backgroundColor: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#222222',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: vs(14),
  },

  appName: {
    color: '#FFFFFF',
    fontSize: s(22),
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: vs(8),
  },
  versionBadge: {
    backgroundColor: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: s(20),
    paddingHorizontal: s(12),
    paddingVertical: vs(4),
  },
  versionText: {
    color: '#888888',
    fontSize: s(11),
    fontWeight: '500',
    letterSpacing: 0.5,
  },

  // ── Info cards ──
  card: {
    backgroundColor: '#111111',
    borderRadius: s(16),
    padding: s(16),
    marginTop: vs(12),
    borderWidth: 1,
    borderColor: '#222222',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
    marginBottom: vs(10),
  },
  sectionTitle: {
    color: '#888888',
    fontSize: s(12),
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  divider: {
    height: 1,
    backgroundColor: '#222222',
    marginBottom: vs(12),
  },
  description: {
    color: '#CCCCCC',
    fontSize: s(13.5),
    lineHeight: s(21),
  },
  role: {
    color: '#888888',
    fontSize: s(12.5),
  },

  // ── Link rows ──
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: vs(10),
    borderBottomWidth: 1,
    borderBottomColor: '#1A1A1A',
  },
  linkIconBox: {
    width: s(36),
    height: s(36),
    borderRadius: s(10),
    backgroundColor: '#1A1A1A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: s(12),
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  linkText: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: s(14),
    fontWeight: '500',
  },

})