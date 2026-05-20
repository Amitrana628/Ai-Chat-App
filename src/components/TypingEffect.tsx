import { StyleSheet, Text, TextStyle, View } from 'react-native';
import React, { useEffect, useState } from 'react';

interface TypingEffectI {
  text: string;
  style: TextStyle;
}

const TypingEffect = ({ text = '', style }: TypingEffectI) => {
  const [displayedText, setDisplayedText] = useState<string>('');

  if (!text) {
    return;
  }
 useEffect(() => {
  setDisplayedText('');
  let index = 0;

  const interval = setInterval(() => {
    if (index >= text?.length) {
      clearInterval(interval);
      return;
    }

    setDisplayedText(text.substring(0, index + 1));
    index++;
  }, 10);

  return () => clearInterval(interval);
}, [text]);
  return (
    <View>
      <Text style={style}>{displayedText}</Text>
    </View>
  );
};

export default TypingEffect;

const styles = StyleSheet.create({});