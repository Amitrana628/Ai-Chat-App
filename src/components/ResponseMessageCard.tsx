import { StyleSheet, Text, View } from "react-native";
import React from 'react'
import { s, vs } from "react-native-size-matters";
import { colors } from "../styles/colors";
import TypingEffect from "./TypingEffect";

interface IResponseMessageCard {
    message: string
}
const ResponseMessageCard = ({ message }: IResponseMessageCard) => {
    return (
        <View style={styles.container}>
            <View style={styles.messagecontainer}>
                <TypingEffect text={message} style={styles.textmessage} />
            </View>
        </View>
    )
}
export default ResponseMessageCard

const styles = StyleSheet.create({
    container: {
        marginVertical: vs(4),
        paddingBottom: vs(4),
        alignItems: 'flex-start',
        paddingHorizontal: s(4),
    },
    messagecontainer: {
        backgroundColor: '#1e1e1e',    // dark card for AI response
        borderRadius: s(18),
        borderBottomLeftRadius: s(4),  // gives a "chat tail" effect on the left
        maxWidth: '75%',
        paddingVertical: s(10),
        paddingHorizontal: s(14),
        alignSelf: 'flex-start',
        borderWidth: 1,
        borderColor: '#333333',
    },
    textmessage: {
        color: '#ffffff',
        fontSize: s(15),
        lineHeight: s(22),
        flexShrink: 1
    }
});