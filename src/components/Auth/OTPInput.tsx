import React, { useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import InputField from '../InputField.tsx';

const OTPInput = ({otp, setOtp}) => {

  const handleInputChange = (value, index) => {
    setOtp(value);
  };

  return (
    <View style={styles.container}>
    <InputField
        pl={"Enter your One Time Password"}
        value={otp}
        handleChange={handleInputChange}
    />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%', // Adjust the width based on how far you want the boxes spaced
    marginTop: 40, // Adjust as needed
  },
  input: {
    width: 50,
    height: 50,
    textAlign: 'center',
    fontSize: 20,
    borderWidth: 1,
    borderColor: '#D3D3D3',
    backgroundColor: '#D8D7D7',
    borderRadius: 8,
    marginHorizontal: 5,
    color: '#000'
  },
});

export default OTPInput;
