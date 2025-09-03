import { View, Text, Image,ScrollView, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import profileSetupImg from '../../../../assets/profileSetup.png';
import LinearGradient from 'react-native-linear-gradient';
import AuthButton from '../../../components/AuthButton';
import BackButton from '../../../components/BackButton.tsx';
import SetUpInitImageComp from '../../../AssetsComponents/SetUpInitImageComp.tsx';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

export default function SetupInit({ navigation } : any) {
    return (
        <View className="flex-1 bg-white">
            <BackButton navigation={navigation} />
            <SetUpInitImageComp className="w-full top-1/4 h-[50%] m-auto absolute"/>
            <View className="p-[2.5vw] flex flex-col h-full justify-between mx-auto">
                <View
                    style={{ marginTop: hp('15%') }}>
                    <Text
                        className='font-semibold text-center text-black'
                        style={{ fontSize: rf(4) }}>Let's Set Up Your</Text>
                    <Text
                        className='font-semibold text-center text-black'
                        style={{ fontSize: rf(4) }}>Profile</Text>
                    <Text
                        className='text-center text-defaultText mt-2'
                        style={{ fontSize: rf(1.8) }}>
                        Get ready to personalize your experience. Follow the steps to complete your profile setup
                    </Text>
                </View>
                <View className="">
                    <AuthButton btnLabel="Continue" navTo="Preferences" navigation={navigation} />
                </View>
            </View>
        </View>
    );
}