import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { s, vs } from 'react-native-size-matters'
import { colors } from '../styles/colors'
import Feather from 'react-native-vector-icons/Feather'
import { useTranslation } from 'react-i18next'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

interface IChatinput{
  messageValue:string,
  setmessageValue:(message:string)=>void,
  onMessageSent:(message:string)=>void,
}

const Chatinput = ({messageValue,setmessageValue,onMessageSent}:IChatinput) => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const sendMessageHandler = ()=>{
    if(messageValue.trim().length>0){
      onMessageSent(messageValue);
      setmessageValue("");
    }
  }
  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, vs(4)) }]}>
      <TextInput
        value={messageValue}
        onChangeText={setmessageValue}
        placeholder={t('type_message')}
        style={styles.input}
        placeholderTextColor={'#666666'}
      />
      <TouchableOpacity style={styles.sendbutton} onPress={sendMessageHandler}>
        <Feather name='send' color={'#fff'} size={s(15)} />
      </TouchableOpacity>
    </View>
  )
}

export default Chatinput

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: s(10),
    backgroundColor: '#000000',        // black bottom bar
    borderTopWidth: 1,
    borderTopColor: '#222222',
    paddingHorizontal: s(12),
  },
  input: {
    flex: 1,
    backgroundColor: '#1a1a1a',        // dark input field
    paddingHorizontal: s(16),
    paddingVertical: vs(10),
    marginRight: s(10),
    borderRadius: s(24),
    color: '#ffffff',
    fontSize: s(14),
    borderWidth: 1,
    borderColor: '#333333',
  },
  sendbutton: {
    width: s(40),
    height: s(40),
    borderRadius: s(20),
    backgroundColor: '#6c63ff',         // blue send button
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#6c63ff',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 5,
  }
})