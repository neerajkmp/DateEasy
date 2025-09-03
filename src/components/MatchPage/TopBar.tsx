import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import AmorrLogo from '../../AssetsComponents/General/AmorrLogo.tsx';
import FilterIcon from '../../AssetsComponents/General/FilterIcon.tsx';
import NotificationsIconComp from '../../AssetsComponents/General/NotificationsIconComp.tsx';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

export default function TopBar({ profileImg }: any) {
  const Navigation = useNavigation();
  return (
    <View className="z-[4] w-full px-6 flex-row justify-between items-center">
      <View className="ml-2">
        <AmorrLogo height={hp('9%')} width={wp('25%')} />
      </View>
      <View className="flex-1 flex-row items-center justify-between">
        <View className="flex-1 flex-row items-center justify-end ">
          <TouchableOpacity className="p-3 mr-2"
            onPress={() => Navigation.navigate('NotificationsPage')}
          >
            <NotificationsIconComp height={hp('2.7%')} width={hp('2.7%')} />
          </TouchableOpacity>
          <TouchableOpacity
            className="p-3"
            onPress={() => Navigation.navigate('MainFilter')}
          >
            <FilterIcon height={hp('2.7%')} width={hp('2.7%')} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
