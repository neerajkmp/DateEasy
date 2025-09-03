// Main.js
import { View, Text, TouchableOpacity, Switch } from 'react-native';
import React, { useState } from 'react';
import { ScrollView } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NotificationIcon from '../../AssetsComponents/SettingIcons/NotificationIcon.tsx';
import DarkModeIcon from '../../AssetsComponents/SettingIcons/DarkModeIcon.tsx';
import StarIcon from '../../AssetsComponents/SettingIcons/StarIcon.tsx';
import ShareIcon from '../../AssetsComponents/SettingIcons/ShareIcon.tsx';
import PrivacyIcon from '../../AssetsComponents/SettingIcons/PrivacyIcon.tsx';
import TermsConditionsIcon from '../../AssetsComponents/SettingIcons/TermsConditionsIcon.tsx';
import CookiesIcon from '../../AssetsComponents/SettingIcons/CookiesIcon.tsx';
import ContactIcon from '../../AssetsComponents/SettingIcons/ContactIcon.tsx';
import FeedbackIcon from '../../AssetsComponents/SettingIcons/FeedbackIcon.tsx';
import LogOutIcon from '../../AssetsComponents/SettingIcons/LogOutIcon.tsx';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';


export default function Main({ navigation }: any) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleSwitch = () => setIsDarkMode(previousState => !previousState);

  const options = [
    { name: 'Notification' , icon: <NotificationIcon height={hp('2.9%')} width={hp('2.9%')} />},
    // { name: 'Dark Mode' , icon:  <DarkModeIcon height={hp('2.9%')} width={hp('2.9%')} />},
    { name: 'Rate App' , icon:  <StarIcon height={hp('2.9%')} width={hp('2.9%')} />},
    { name: 'Share App' , icon:  <ShareIcon height={hp('2.9%')} width={hp('2.9%')} /> },
    { name: 'Privacy Policy' , icon:  <PrivacyIcon height={hp('2.9%')} width={hp('2.9%')} />, navigateTo: 'PrivacyPolicy' },
    { name: 'Terms and Conditions' , icon:  <TermsConditionsIcon height={hp('2.9%')} width={hp('2.9%')} />, navigateTo: 'TermsAndConditions' },
    { name: 'Cookies Policy' , icon:  <CookiesIcon height={hp('2.9%')} width={hp('2.9%')} />, navigateTo: 'Cookies' },
    { name: 'Contact' , icon:  <ContactIcon height={hp('2.9%')} width={hp('2.9%')} />},
    { name: 'Feedback' , icon:  <FeedbackIcon height={hp('2.9%')} width={hp('2.9%')} /> },
  ];

  const handleLogout = () => {
    AsyncStorage.setItem('userData', "nan");
    AsyncStorage.clear();
    navigation.replace('SplashScreen');
  }

  return (
    <ScrollView>
      {/* Header */}
      <View className="bg-white">
        <View className="flex-row items-center space-x-2 m-3 mb-1 pt-4 pb-2">
          <TouchableOpacity className=" " onPress={() => navigation.goBack()}>
            <Icon name="chevron-left" color={'#3B3535'} size={hp('4.5%')} />
          </TouchableOpacity>
          <Text style={{ fontSize: rf(2.2)}} className="text-black text-xl">Settings</Text>
        </View>
      </View>

      {/* Options */}
      <View className="my-2 space-y-2 p-5">
      

        {/* Other Options */}
        {options.map((option, index) => (
          <TouchableOpacity
          style={{ marginBottom: hp('1%')}}
            activeOpacity={0.4}
            key={index}
            onPress={() => {
              setSelectedOption(option.name);
              if (option.navigateTo) {
                navigation.navigate(option.navigateTo);
              }
            }}
            className={`flex-row p-3 rounded items-center`}>
          <View className="mr-5">{option.icon}</View>
            {index != 1 && (
              <Text style={{ fontSize: rf(1.9)}} className="text-black text-base">{option.name}</Text>
            )}
            {index == 1 && (
              <View  className="flex flex-row justify-between w-[90%]">
                <Text style={{ fontSize: rf(1.9)}} className="text-black text-base">{option.name}</Text>
                {/* <Switch
                  trackColor={{ false: '#C2C2C2', true: '#81b0ff' }}
                  thumbColor={isDarkMode ? '#f5dd4b' : '#f4f3f4'}
                  onValueChange={toggleSwitch}
                  value={isDarkMode}
                /> */}
              </View>
            )}
          </TouchableOpacity>
        ))}
        <TouchableOpacity
        style={{ marginBottom: hp('1%')}}
          onPress={() => {
            handleLogout();
          }}
          className={`p-3 rounded flex-row items-center`}>
          <LogOutIcon height={hp('2.9%')} width={hp('2.9%')}  />
          <View className="flex flex-row ml-5 justify-between">
            <Text style={{ fontSize: rf(1.9)}} className="text-red-600 text-base">Logout</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
