import React, { useState, useEffect } from 'react';
import { View, TextInput, Text, Animated, StyleSheet, Dimensions } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import { red100 } from 'react-native-paper/lib/typescript/styles/themes/v2/colors';

const InputField = ({ pl="Enter here", value, handleChange, alerted=false, alertMessage="", secureTextEntry = false }) => {
  const [isFocused, setIsFocused] = useState(false);
  const animatedPlaceholder = new Animated.Value(value ? 1 : 0); // If there’s text, start with placeholder up
  const ratio = Dimensions.get('window').height / Dimensions.get('window').width;

  useEffect(() => {
    Animated.timing(animatedPlaceholder, {
      toValue: isFocused || value ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused, value]);

  const placeholderStyle = {
    top: animatedPlaceholder.interpolate({
      inputRange: [0, 1],
      outputRange: [14, -8],
    }),
    fontSize: animatedPlaceholder.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 12],
    }),
    color: animatedPlaceholder.interpolate({
      inputRange: [0, 1],
      outputRange: ['gray', 'gray'],
    }),
  };

  return (
    <View className="w-full">
      <View className="relative">
        <TextInput
          value={value}
          placeholder={pl}
          placeholderTextColor="rgba(0, 0, 0, 0.5)"
          onChangeText={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          secureTextEntry={secureTextEntry}
          className={`border ${alerted ? 'border-red-600' : isFocused ? 'border-black' : 'border-gray-300'}
                bg-white text-black rounded-xl w-full`}
               style={{
                   paddingLeft: (ratio < 2) ? hp('2.4') : hp('2.7'),
                   paddingTop: (ratio < 2) ? hp('0.8') : hp('1.3'),
                   paddingBottom: (ratio < 2) ? hp('0.8') : hp('1.3'),
                   marginBottom:(ratio < 2) ? hp('0.8') : hp('1.3'),
                   fontSize:  (ratio < 2) ? rf(2) : rf(1.8),
               }}
        />
        { alerted && alertMessage!="" && <Text 
          style={{
            marginTop: -hp('1.3'),
            paddingTop: hp('.3'),
            paddingBottom: hp('2'),
            fontSize: rf(1.8),
            color: '#FF0000',
          }}
          className="text-black"> {alertMessage} 
        </Text>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  placeholder: {
    zIndex: 1,
  },
});

export default InputField;

