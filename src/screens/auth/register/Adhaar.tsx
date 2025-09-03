

import {
  Image,
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import AdhaarVerify from '../../../../assets/AdhaarVerify.png';
import AuthButton from '../../../components/AuthButton';
import InputField from '../../../components/InputField';
import leftArrow from '../../../../assets/leftArrow.png';

export default function Adhaar({ navigation }: any) {
  const [adhaar, setAdhaar] = useState("8888999933337777");

  const handleInputChange = (value: any) => {
    setAdhaar(value);
  };

  return (
    <ScrollView className="flex-1 mt-8 bg-white">
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Image className='m-3' source={leftArrow} width={50} />
      </TouchableOpacity>

      <View className="p-5 w-[80%] mx-auto">
        <Image className="" source={AdhaarVerify} />
      </View>

      <View className="">
        <Text
          style={{ fontFamily: 'Satoshi' }}
          className="text-3xl font-bold text-center text-gray-800">
          Verify Your Aadhaar
        </Text>
        <Text className="text-center text-defaultText ml-14 p-2 w-[70%]">
          Verifying Aadhaar is mandatory for using certain features of Amorr.
        </Text>
      </View>

      <View className="m-8 h-[45%] flex flex-col justify-between">
        <View className="flex flex-col gap-[20px] items-center">
          {/* Aadhaar Input Field */}
          <View className="w-full">
            <InputField
              pl="Enter Your Aadhaar Number"
              handleChange={handleInputChange}
              placeholderTextColor="gray" // Ensure correct color for placeholder
            />
          </View>
          <Text className="text-center p-2 text-defaultText">Or</Text>
          <TouchableOpacity
            className="bg-[#D9D9D9] w-28 items-center rounded-3xl"
            onPress={() => navigation.navigate('Otp')}
          >
            <Text className="text-center p-3 text-[#1877F2]">Verify Later</Text>
          </TouchableOpacity>
        </View>

        <View>
          <AuthButton
            btnLabel="Continue"
            navTo="Otp"
            navigation={navigation}
          />
        </View>
      </View>
    </ScrollView>
  );
}

// /* COMMENTS BY AYUSH  */
// // text/placeholder colors everywhere are white
// // you need to give text color always to "text-defaultText"
// // Spelling of Continue is wrong