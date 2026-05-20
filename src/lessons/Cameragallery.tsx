import { Image, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { launchCamera, launchImageLibrary } from 'react-native-image-picker'

const Cameragallery = () => {

  const [selectedimage, setimage] = useState<string | null>(null);

  const openGallery = async () => {
    try {
      const result = await launchImageLibrary({ mediaType: "photo" })

      if (!result.didCancel && result.assets) {
        setimage(result.assets[0].uri || null)
      }

    } catch (error) {
      console.log("error occured", error);
    }
  }

  const openCamera = async () => {
    try {
      const result = await launchCamera({ mediaType: "photo" })

      if (!result.didCancel && result.assets) {
        setimage(result.assets[0].uri || null)
      }

    } catch (error) {
      console.log("error occured", error);
    }
  }

  return (
    <View>

      <Text style={{ color: 'white', fontSize: 30 }} onPress={openGallery}>
        Open Gallery
      </Text>

      <Text style={{ color: 'white', fontSize: 30 }} onPress={openCamera}>
        Open Camera
      </Text>

      {selectedimage && (
        <Image
          style={{ height: 80, width: 80, borderRadius: 40 }}
          source={{ uri: selectedimage }}
        />
      )}

    </View>
  )
}

export default Cameragallery

const styles = StyleSheet.create({})