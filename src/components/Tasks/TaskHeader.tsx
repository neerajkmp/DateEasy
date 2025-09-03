// TaskHeader.tsx

import React from 'react';
import { View, Text, TouchableOpacity } from "react-native";
import CircleWithArrow from '../CircleWithArrow.tsx';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

const TaskHeader = ({title, navBackTo}) => {
    const navigation = useNavigation();
      return (
        <View className="flex-row justify-between items-center px-4 py-3 bg-white shadow-sm">
        <TouchableOpacity className="ml-3" onPress={() => navigation.navigate(navBackTo)}>
          <View className="rounded-full h-11 w-11 justify-center items-center">
            <Icon
                name="chevron-left"
                size={hp('2.7%')}
                color={'black'}
            />
          </View>
        </TouchableOpacity>
        <Text 
          style={{ fontSize: rf(2.8) }}
          className="text-black font-bold">{title}</Text>
        <TouchableOpacity className="mr-3">
          <View className="rounded-full h-11 w-11 justify-center items-center">
          <Icon
              name="info-circle"
                size={hp('3%')}
              color={'black'}
          />
          </View>
        </TouchableOpacity>

        </View>
      );
};

export default TaskHeader;

