import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { s, vs } from 'react-native-size-matters'

const Radiocard = ({ label, selecteditem = false, Buttonpressed }: any) => {
  return (
    <TouchableOpacity
      activeOpacity={0.75}
      style={[styles.row, selecteditem && styles.rowSelected]}
      onPress={Buttonpressed}
    >
      <Text style={[styles.label, selecteditem && styles.labelSelected]}>
        {label}
      </Text>
      <View style={[styles.radioOuter, selecteditem && styles.radioOuterSelected]}>
        {selecteditem && <View style={styles.radioInner} />}
      </View>
    </TouchableOpacity>
  )
}

export default Radiocard

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: vs(12),
    paddingHorizontal: s(14),
    borderRadius: s(12),
    marginBottom: vs(6),
    backgroundColor: '#1A1A1A',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  rowSelected: {
    borderColor: '#FFFFFF',
    backgroundColor: '#2A2A2A',
  },
  label: {
    flex: 1,
    color: '#aaa',
    fontSize: s(14),
    fontWeight: '500',
  },
  labelSelected: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  radioOuter: {
    width: s(20),
    height: s(20),
    borderRadius: s(10),
    borderWidth: 2,
    borderColor: '#444444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterSelected: {
    borderColor: '#FFFFFF',
  },
  radioInner: {
    width: s(10),
    height: s(10),
    borderRadius: s(5),
    backgroundColor: '#FFFFFF',
  },
})