import { KeyboardTypeOptions, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { Controller, Control, FieldValues, Path } from 'react-hook-form'
import { s, vs } from 'react-native-size-matters'

interface Text_inputI<T extends FieldValues>{
    name:Path<T>,
    control:Control<T>,
    placeholder:string,
    secureTextEntry?:boolean,
    keyboardType?:KeyboardTypeOptions;
}
const Text_input = <T extends FieldValues>({ name, control, placeholder,secureTextEntry,keyboardType }:Text_inputI<T>) => {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field: { value, onChange }, fieldState: { error } }) => {
                return (
                    <>
                        <TextInput placeholder={placeholder} placeholderTextColor={'#aaa'} value={value} onChangeText={onChange} style={[styles.input,error&&{borderColor:'#EF4444'}]} secureTextEntry={secureTextEntry}  keyboardType={keyboardType}/>
                        {
                            error&&(
                                <Text style={{color:'#F87171',fontSize:s(10),marginTop:s(7),marginHorizontal:s(8)}}>{error.message}</Text>
                            )
                        }

                    </>

                )
            }}


        />
    )
}

export default Text_input

const styles = StyleSheet.create({
    input: {
        backgroundColor: '#1c1c1c',
        borderRadius: s(12),
        paddingHorizontal: s(16),
        paddingVertical: vs(14),
        color: '#fff',
        fontSize: s(15),
        borderWidth: s(1),
        borderColor: '#333333',
       
    }
})