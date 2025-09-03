import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView
} from 'react-native';
import AuthButton from '../../../components/AuthButton';
import InputField from '../../../components/InputField';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import BackButton from '../../../components/BackButton.tsx';
import ForgotPassImageComp from '../../../AssetsComponents/ForgotPassImageComp.tsx';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import { useToast } from 'react-native-toast-notifications';
import callApi from '../../../util/api.js';

const EmailInputForgotPassPage = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const toast = useToast();

  const handleSendOtp = () => {
      if(email.length == 0)
        Alert.alert("Invalid Input","Enter Email ID to Continue !");
      else if( validateEmail(email)==false )
        Alert.alert("Invalid Input","Entered Email ID is of Invalid Format !");
      else if( validateEmail(email) )
      {
        sendOtp(email, true);
      }
      else
        Alert.alert("Error","Something is wrong !");
  };

  const validateEmail = (inputEmail) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email format regex
    if (emailRegex.test(inputEmail)) {
      return true;
    } else {
      return false;
    }
  };

  const handleEmailChange = (value) => {
    if( value.length < 100 )
        setEmail(value);
  };

  const sendOtp = async (userEmail: any, isforgotemail: any) => {
    try {
      const response = await callApi(
        '/auth/send-email-otp',
        { email: userEmail, isforgotemail: isforgotemail },
        'POST',
      );
      if (response.statusCode === 200) {
        console.log('OTP sent successfully');
        navigation.navigate("Otp", {email: email, passwordResetReq: true});
      } else {
        toast.show('Failed to send OTP', {
          type: "danger",
          placement: "bottom",
          duration: 2000,
          offset: 30,
          animationType: "slide-in",
        });
      }
    } catch (error) {
      console.error(error);
      toast.show("Failed to send OTP. Please try again later.", {
        type: "danger",
        placement: "bottom",
        duration: 2000,
        offset: 30,
        animationType: "slide-in",
      });
    }
  };

  return (
    <View className="bg-white flex-1">
        <BackButton navigation={navigation} />
        <ScrollView
            className="flex-1 mx-auto"
            style={{
                gap: hp('5%'),
                marginVertical: hp('4%') ,
                paddingHorizontal: wp('6%'),
                height: hp('60%')
            }}>
            <View className="mx-auto my-5">
              <ForgotPassImageComp height={hp('30%')} width={wp('80%')} />
            </View>
            <View className="pb-[40px] gap-[20px]">

              <Text className="font-semibold text-center text-black"  style={{ fontSize: rf(3.5)}}>
                Forgot Password
              </Text>

              <View className="flex flex-row justify-center space-x-4">
                <InputField
                    pl="Enter Your Email"
                    handleChange={(value: any) => handleEmailChange(value)}
                    value={email}
                  />
              </View>
            </View>
        </ScrollView>

        <View className="w-[95%] mx-auto pb-[2.5vw]">
          <AuthButton btnLabel="Send OTP" onPress={handleSendOtp} navTo="" />
        </View>


    </View>
  );
};

export default EmailInputForgotPassPage;
