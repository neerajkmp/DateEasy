import React from 'react';
import { View, Text, TextInput, ScrollView, Image, TouchableOpacity } from "react-native";
import testImage from '../../../assets/Female.png';
import CircleWithArrow from '../CircleWithArrow.tsx';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

const InProgressCard = ({ item, name, currImage, description }) => {
  return (
      <View
        key={item}
        className="border-2 bg-white shadow-lg rounded-2xl p-4 w-64 mr-4 flex-col"
        style={{ borderColor: '#CACACA' , backgroundColor: '#FFF'}}
        >
        <View className="flex flex-row">
            <Image
              source={currImage}
              className="h-10 w-10 rounded-full"
            />
            <Text 
              style={{ fontSize: rf(2) }}
              className="font-bold ml-3 p-1 text-gray-600">{name}</Text>
        </View>

        <View className="mt-4 mb-2 flex-1">
          <Text 
            style={{ fontSize: rf(1.6) }}
            className="text-sm text-gray-600">Today's Task</Text>
          <Text 
            style={{ fontSize: rf(1.7) }}
            className="text-base font-bold text-gray-800 mt-1">{description}</Text>
        </View>
        <View className="flex items-end">
            <TouchableOpacity>
            <CircleWithArrow
                radius={hp('2.5%')}
                arrowSize={hp('2.5%')}
                backgroundColor={'#F5E0F7'}
                arrowColor={'#1D252C'}
              />
            </TouchableOpacity>
        </View>
      </View>
  );
};

export default InProgressCard;