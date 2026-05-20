import { StyleSheet, Text, View, TouchableOpacity, FlatList } from 'react-native'
import React, { useState } from 'react'
import { s, vs } from 'react-native-size-matters'
import Radiocard from './Radiocard'
import { languageRadiobutton } from '../constants/languagebutton'
import { useTranslation } from 'react-i18next'
import i18n from '../Localization/i18'

const ModalLanguagechange = ({ modalValue }: any) => {
    const [selecteditem, setselecteditem] = useState('');
    const { t } = useTranslation();

    const onSavePress = async () => {
        if (selecteditem) {
            await i18n.changeLanguage(selecteditem);
        }
        modalValue(false);
    };

    return (
        <View style={styles.maincontainer}>
            <View style={styles.modalcontainer}>

                {/* Handle bar */}
                <View style={styles.handle} />

                {/* Title */}
                <Text style={styles.title}>{t('give_your_preference')}</Text>
                <Text style={styles.subtitle}>Select your language below</Text>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Radio Buttons */}
                <FlatList
                    data={languageRadiobutton}
                    keyExtractor={(item) => item.code}
                    scrollEnabled={false}
                    renderItem={({ item }) => (
                        <Radiocard
                            label={t(item.labelKey)}
                            Buttonpressed={() => setselecteditem(item.code)}
                            selecteditem={selecteditem === item.code}
                        />
                    )}
                />

                {/* Save Button */}
                <TouchableOpacity
                    style={[styles.button, !selecteditem && styles.buttonDisabled]}
                    onPress={onSavePress}
                >
                    <Text style={styles.buttonText}>{t('save')}</Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}

export default ModalLanguagechange

const styles = StyleSheet.create({
    maincontainer: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.55)',
    },
    modalcontainer: {
        backgroundColor: '#111111',
        borderTopLeftRadius: s(24),
        borderTopRightRadius: s(24),
        paddingHorizontal: s(20),
        paddingTop: vs(12),
        paddingBottom: vs(30),
        elevation: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.6,
        shadowRadius: 12,
    },
    handle: {
        width: s(42),
        height: vs(5),
        backgroundColor: '#333333',
        borderRadius: s(10),
        alignSelf: 'center',
        marginBottom: vs(16),
    },
    title: {
        color: '#FFFFFF',
        fontSize: s(16),
        fontWeight: '700',
        textAlign: 'center',
        letterSpacing: 0.3,
    },
    subtitle: {
        color: '#888888',
        fontSize: s(12),
        textAlign: 'center',
        marginTop: vs(4),
        marginBottom: vs(12),
    },
    divider: {
        height: 1,
        backgroundColor: '#222222',
        marginBottom: vs(10),
    },
    button: {
        marginTop: vs(16),
        backgroundColor: '#FFFFFF',
        borderRadius: s(14),
        height: vs(48),
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 6,
        shadowColor: '#ffffff',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    buttonDisabled: {
        backgroundColor: '#222222',
        elevation: 0,
        shadowOpacity: 0,
    },
    buttonText: {
        color: '#000000',
        fontSize: s(14),
        fontWeight: '700',
        letterSpacing: 1.2,
        textTransform: 'uppercase',
    },
})