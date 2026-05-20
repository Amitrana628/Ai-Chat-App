import { StyleSheet, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { s } from 'react-native-size-matters'

// Props: onPress is the function called when the icon is tapped
interface MenuIconProps {
  onPress: () => void;
}

// MenuIcon is a standalone hamburger (☰) button component
const MenuIcon = ({ onPress }: MenuIconProps) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.button}>
      {/* Three white lines = hamburger icon */}
      <View style={styles.line} />
      <View style={styles.line} />
      <View style={styles.line} />
    </TouchableOpacity>
  )
}

export default MenuIcon

const styles = StyleSheet.create({
  button: {
    padding: s(8),          // bigger tap area
    gap: s(5),              // space between the lines
    justifyContent: 'center',
  },
  line: {
    width: s(22),
    height: 2,
    backgroundColor: '#ffffff',
    borderRadius: 2,
  },
})
