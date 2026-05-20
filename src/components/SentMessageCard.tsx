import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { s, vs } from 'react-native-size-matters'
import { colors } from '../styles/colors'

interface ISentMessageCard{
    message:string
}
const SentMessageCard = ({ message }: ISentMessageCard) => {
    return (
        <View style={styles.container}>
            <View style={styles.messagecontainer}>
                <Text style={styles.textmessage}>{message}</Text>
            </View>
        </View>
    )
}

export default SentMessageCard

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginVertical: vs(4),
        paddingHorizontal: s(4),
    },
    messagecontainer: {
        backgroundColor: '#6c63ff',    // blue/purple bubble for sent messages
        borderRadius: s(18),
        borderBottomRightRadius: s(4), // gives a "chat tail" effect
        maxWidth: "75%",
        paddingVertical: s(10),
        paddingHorizontal: s(14),
        shadowColor: '#6c63ff',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 3,
    },
    textmessage: {
        fontSize: s(15),
        color: '#fff',
        flexShrink: 1,
        lineHeight: s(22)
    }
})