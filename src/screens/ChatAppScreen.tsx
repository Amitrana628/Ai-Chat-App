import { FlatList, KeyboardAvoidingView, StatusBar, StyleSheet, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { colors } from '../styles/colors'
import { s, vs } from 'react-native-size-matters'
import AppHeader from '../components/AppHeader'
import Entypo from 'react-native-vector-icons/Entypo'
import SentMessageCard from '../components/SentMessageCard'
import ResponseMessageCard from '../components/ResponseMessageCard'
import { Recieved, Sent } from '../constants/chat'
import Chatinput from '../components/Chatinput'
import EmptyChat from '../components/EmptyChat'

import { getOpenApiResponse } from '../api/http_request'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { isIOS, isAndroid } from '@react-native-firebase/app/dist/module/common'
import { useTranslation } from 'react-i18next'

interface Message {
    message: string,
    type: string,
    id: number
}
const messageList: Message[] = [

]
const ChatAppScreen = () => {
    const { t } = useTranslation();
    const [messageData, setmessageData] = useState<Message[]>([]);
    const [msgInput, setMsgInput] = useState("");
    const Flatistref = useRef<FlatList>(null);

    const [isloading, setIsLoading] = useState(false);
    const navigation = useNavigation(); // get navigation so we can open/close the drawer


    // Function to send a message to app
    const onMessageSent = (message: string) => {
        setmessageData(prevMessages => [
            ...prevMessages,
            {
                message: message,
                type: Sent,
                id: prevMessages.length + 1
            }
        ]);

        setTimeout(() => {
            getResFromApi(message);
        }, 1000);
    }

    // Function that is responsible to call the api open Ai function
    const getResFromApi = async (msg: string) => {
        setIsLoading(true);
        const generatedText = await getOpenApiResponse(msg)
        onGetResponse(generatedText);
        setIsLoading(false);
    }

    // Function to show recieved message
    const onGetResponse = (response: string) => {
        setmessageData(prevMessages => {
            return [
                ...prevMessages,
                {
                    message: response,
                    type: Recieved,
                    id: prevMessages.length + 1
                }
            ]
        }
        )
    }
    useEffect(() => {
        scrolltoBottom();
    }, [messageData])

    // Function that is responsible for Auto scrolling to bottom
    const scrolltoBottom = () => {
        Flatistref.current?.scrollToEnd({ animated: true });
    }
    return (
        <View style={isIOS ? styles.ios : styles.android}>

            <StatusBar barStyle={'dark-content'} />
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={isIOS ? 'padding' : 'height'}
                keyboardVerticalOffset={isIOS ? s(30) : 0}>

                {/* Header row: Entypo menu icon on the left, AppHeader (logo) on the right */}
                <View style={styles.headerRow}>
                    <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}>
                        <Entypo name="menu" size={40} color="#ffffff" />
                    </TouchableOpacity>
                    <AppHeader />
                </View>
                <FlatList
                    onLayout={scrolltoBottom}
                    onContentSizeChange={scrolltoBottom}
                    ref={Flatistref}
                    data={messageData}
                    keyExtractor={(item) => item.id?.toString()}
                    renderItem={({ item }) => {
                        return item.type === Sent ? (
                            <SentMessageCard message={item.message} />
                        ) :
                            (
                                <ResponseMessageCard message={item.message} />
                            )
                    }}
                    contentContainerStyle={{ paddingHorizontal: s(8) }}
                    ListEmptyComponent={<EmptyChat />}
                />
                {isloading && <View style={{ paddingHorizontal: s(8) }}>
                    <ResponseMessageCard message={t('thinking')} />
                </View>}


                <Chatinput messageValue={msgInput} setmessageValue={setMsgInput} onMessageSent={onMessageSent} />
            </KeyboardAvoidingView>

        </View>
    )
}

export default ChatAppScreen

const styles = StyleSheet.create({
    headerRow: {
        flexDirection: 'row',       // place MenuIcon and AppHeader side by side
        alignItems: 'center',
        backgroundColor: '#000000',
        borderBottomWidth: 1,
        borderBottomColor: '#222222',
        paddingHorizontal: s(8),
    },
    ios: {
        marginTop: vs(40),
        flex: 1,
        backgroundColor: '#000000'
    }
    ,
    android: {
        marginTop: vs(30),
        flex: 1,
        backgroundColor: '#000000'
    }
})