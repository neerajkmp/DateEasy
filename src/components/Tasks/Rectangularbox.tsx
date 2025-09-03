import {View, Text} from 'react-native';
import React from 'react';

export default function Rectangularbox({Header, currentStep, Description}) {
  const bottom = 0;
  const top = 0;
  const left = 0;
  const right = 0;

  return (
    <View
      className="bg-white   m-6 -translate-y-16  rounded-xl"
      style={{elevation: 2}}>
      <View className="">
        <Text className="text-defaultText mt-3 text-xl  justify-center text-center">
          {Header.Normal}
        </Text>
        <Text className="font-bold text-3xl text-center text-defaultText">
          {Header.Highlight}
        </Text>
        <Text className="text-defaultText p-3 m-5 justify-center text-center">
          {Description}
        </Text>
        <View
          style={{position: 'absolute'}}
          className={`rounded-full  p-2 bg-[#FEC341] bottom-0 right-0`}>
          <Text className="text-defaultText text-3xl ">{currentStep}</Text>
        </View>
      </View>
    </View>
  );
}
