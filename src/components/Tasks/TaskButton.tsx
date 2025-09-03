import {View, Text} from 'react-native';
import React from 'react';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';

export default function TaskButton({label, onPress}) {
  const navigation = useNavigation();
  return (
    <View className="" >
      <TouchableOpacity onPress={onPress}>
        <View className=" rounded-2xl bg-[#752CC8]">
          <Text className="text-white p-3 justify-center text-center">
            {label}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}
