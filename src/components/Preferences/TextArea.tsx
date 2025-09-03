import React from 'react';
import {SafeAreaView, TextInput, StyleSheet} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

export default function TextArea({text, setText}: any) {
    const changeText = (value) => {
        if(value.length < 3500)
            setText(value)
    };
  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        style={styles.textInput}
        onChangeText={value => changeText(value)}
        value={text}
        placeholder="Write here"
        placeholderTextColor="#7D7777"
        multiline={true}
        textAlignVertical="top"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 12,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#7C3AED', // Violet color
    borderRadius: 12,
    padding: 8,
    color: '#000',
    fontSize: rf(1.7),
    lineHeight: rf(2.3),
    height: hp('15%'), // Fixed height for approximately 4 lines
  },
});
