import React, {useEffect, useState, useRef} from 'react';
import {View, Text, TextInput, TouchableOpacity} from 'react-native';
import AuthButton from '../../../components/AuthButton';
import callApi from '../../../util/api'; // Adjust the import path as needed
import {getCurUser} from '../../../util/getUser';
import OTPVerifyImageComp from '../../../AssetsComponents/OTPVerifyImageComp.tsx';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import BackButton from '../../../components/BackButton.tsx';
import {useToast} from 'react-native-toast-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Otp = ({navigation, route}: any) => {
  const toast = useToast();
  const [otp, setOtp] = useState('');
  const [curUser, setCurUser] = useState();
  const [loading, setLoading] = useState(false);
  const useremail = route.params?.email || 'err @gmail.com';
  const isforgotPassRedirect = route.params?.forgotPassRedirect || true;
  const isResetPasswordReq = route.params?.passwordResetReq || false;
  const [email, setEmail] = useState('');
  const [lastSentOtpTime, setLastSentOtpTime] = useState(new Date());
  const [timeLeftForOTPResend, setTimeLeftForOTPResend] = useState('01:00');
  const [timeLeftInSeconds, setTimeLeftInSeconds] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    const getEmail = async () => {
      const user = await getCurUser();
      setCurUser(user);
      setEmail(user?.email);
    };
    getEmail();
  }, []);
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeftForOTPResend(getTimeDifference());
    }, 1000);

    return () => clearInterval(timer); // Cleanup the timer when component unmounts
  }, []);

  function getTimeDifference() {
    // Parse lastSentOtpTime into a Date object
    const lastTime = new Date(lastSentOtpTime);
    const currentTime = new Date();

    // Calculate the time difference in milliseconds
    const timeDifference = currentTime - lastTime;

    // If the difference is negative, return "00:00" (time in the future is invalid)
    if (timeDifference < 0) return '00:00';

    // Convert milliseconds into total seconds
    let totalSeconds = Math.floor(timeDifference / 1000);
    setTimeLeftInSeconds(totalSeconds);
    totalSeconds = 60 - totalSeconds;
    // Calculate minutes and seconds
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    // Format minutes and seconds as two-digit strings
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');

    // Return the time difference in mm:ss format
    return `${formattedMinutes}:${formattedSeconds}`;
  }
  const focusInput = () => {
    // Programmatically focus the input field
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };
  const sendOtp = async (userEmail: any, isforgotemail: any) => {
    try {
      const response = await callApi(
        '/auth/send-email-otp',
        {email: userEmail, isforgotemail: isforgotemail},
        'POST',
      );

      if (response.statusCode === 200) {
        toast.show('OTP sent successfully', {
          type: 'success',
          placement: 'bottom',
          duration: 2000,
          offset: 30,
          animationType: 'slide-in',
        });
      } else {
        toast.show('Failed to send OTP', {
          type: 'danger',
          placement: 'bottom',
          duration: 2000,
          offset: 30,
          animationType: 'slide-in',
        });
      }
    } catch (error) {
      console.error(error);
      toast.show('Failed to send OTP. Please try again later.', {
        type: 'danger',
        placement: 'bottom',
        duration: 2000,
        offset: 30,
        animationType: 'slide-in',
      });
    }
  };
  const verifyOtpForLogin = async () => {
    const otpValue = otp;
    if (otpValue.length !== 4) {
      toast.show('Please enter the full OTP.', {
        type: 'danger',
        placement: 'bottom',
        duration: 2000,
        offset: 30,
        animationType: 'slide-in',
      });
      return;
    }

    try {
      const result = await callApi(
        '/auth/login',
        {email: useremail, otp: otpValue},
        'POST',
      );

      if (result.statusCode === 200) {
        AsyncStorage.setItem('userData', JSON.stringify(result.data));
        const userID = result.data.profileID;
        const profileResponse = await callApi(
          '/profile/fetch/id',
          {profileID: userID},
          'POST',
        );

        if (profileResponse.statusCode === 200) {
          const profile = profileResponse.data;

          // We will have Paths of those pages, whose data
          // are not filled by users yet, and then pass this array
          // to pages, so page redirect to next page of this array only.
          // If this is not passed to those pages,
          // they will work with there static values of next path only.
          let navPath = [];

          if (isResetPasswordReq) {
            navigation.navigate('ResetPassword', {forgotemail: useremail});
            return;
          } else if (
            !profile.dob ||
            !profile.height ||
            !profile.location ||
            !profile.gender ||
            !profile.lookingFor
          ) {
            navigation.navigate('SetupInit');
          }
          if (!profile.specInterests || profile.specInterests.length === 0) {
            navPath.push('KnowYouBetter');
          }
          if (!profile.promptsAnswers || profile.promptsAnswers.length === 0) {
            navPath.push('PromptAndAnswers');
          }
          if (!profile.interests || profile.interests.length === 0) {
            navPath.push('MultipleInterests');
          }
          if (!profile.userPhotos || profile.userPhotos.length === 0) {
            navPath.push('YourBestShots');
          }

          if (navPath.length > 0) {
            navigation.navigate(navPath[0], {navPath: navPath?.slice(1)});
          } else {
            navigation.navigate('MainStack');
          }
        } else {
          toast.show('Failed to fetch profile details.', {
            type: 'danger',
            placement: 'bottom',
            duration: 2000,
            offset: 30,
            animationType: 'slide-in',
          });
        }
      } else {
        toast.show('Something went wrong.', {
          type: 'danger',
          placement: 'bottom',
          duration: 2000,
          offset: 30,
          animationType: 'slide-in',
        });
      }
    } catch (error) {
      toast.show('Failed to login. Please try again later.', {
        type: 'danger',
        placement: 'bottom',
        duration: 2000,
        offset: 30,
        animationType: 'slide-in',
      });
    }
  };
  const resendOtp = () => {
    sendOtp(useremail, isforgotPassRedirect);
    setLastSentOtpTime(new Date());
  };
  const handleInputChange = text => {
    if (text.length <= 4) setOtp(text);
  };
  const verifyOtp = async () => {
    console.log(email);
    const otpValue = otp;
    const payload = {
      email: email,
      otp: otpValue,
    };

    try {
      const response = await callApi('/auth/verify-email-otp', payload, 'POST');
      if (response.statusCode === 200) {
        toast.show('Email verified successfully', {
          type: 'success',
          placement: 'bottom',
          duration: 2000,
          offset: 30,
          animationType: 'slide-in',
        });
        navigation.navigate('SetupInit');
      } else {
        toast.show('Something went wrong', {
          type: 'danger',
          placement: 'bottom',
          duration: 2000,
          offset: 30,
          animationType: 'slide-in',
        });
      }
    } catch (error) {
      console.error(error);
      toast.show('Failed to verify OTP. Please try again later.', {
        type: 'danger',
        placement: 'bottom',
        duration: 2000,
        offset: 30,
        animationType: 'slide-in',
      });
    }
  };

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <View className="w-full h-full pt-[60px] flex flex-col justify-between">
        <BackButton navigation={navigation} />
        <View className="mx-auto">
          <OTPVerifyImageComp />
        </View>
        <View style={{paddingBottom: hp('7%')}}>
          <Text
            className=" font-semibold text-center text-black"
            style={{fontSize: rf(3.7)}}>
            OTP Verification
          </Text>
          <Text
            className="text-center text-blue-500 mt-2"
            style={{fontSize: rf(1.6)}}>
            Enter The OTP Sent on{' '}
            <Text className="font-semibold">
              {useremail?.slice(0, 3)}*****{useremail?.slice(-10)}
            </Text>
          </Text>
          {isforgotPassRedirect && (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              className="flex flex-row items-center justify-center">
              <Text
                className="text-indigo-600 text-center mr-1"
                style={{fontSize: rf(1.6)}}>
                Edit Email
              </Text>
              <Icon name="pencil" color={'#4f46e5'} size={18} />
            </TouchableOpacity>
          )}
          {/* <View className="flex flex-row justify-center space-x-4">
                <OTPInput otp={otp} setOtp={setOtp}/> */}
          <View className="flex flex-col justify-center items-center mt-8 space-x-4">
            <TextInput
              ref={inputRef}
              style={{opacity: 0, height: hp('0%'), width: wp('0%')}}
              value={otp}
              onChangeText={handleInputChange}
              keyboardType="numeric" // Ensures only numbers can be entered
            />
            <View className="flex flex-row -mt-3">
              {[0, 1, 2, 3].map((digit, index) => (
                <>
                  {otp[digit] && (
                    <TouchableOpacity
                      key={index}
                      onPress={focusInput}
                      className="border border-gray-400 bg-gray-200 mx-3 rounded-lg items-center justify-center"
                      style={{height: hp('7%'), width: wp('10%')}}>
                      <Text
                        style={{fontSize: rf(3)}}
                        className="m-0 bg-gray-200 text-center text-black">
                        {otp[digit]}
                      </Text>
                    </TouchableOpacity>
                  )}
                  {!otp[digit] && (
                    <TouchableOpacity
                      key={index}
                      onPress={focusInput}
                      className="border border-gray-400 bg-white mx-3 rounded-lg items-center justify-center"
                      style={{height: hp('7%'), width: wp('10%')}}>
                      <Text
                        style={{fontSize: rf(3)}}
                        className="m-0 bg-gray-200 text-center text-black">
                        {otp[digit]}
                      </Text>
                    </TouchableOpacity>
                  )}
                </>
              ))}
            </View>
          </View>
          <View className="flex flex-row justify-center mt-4">
            <Text
              className="flex flex-row justify-center text-defaultText"
              style={{fontSize: rf(1.7)}}>
              Didn't receive the OTP?
            </Text>
            {timeLeftInSeconds < 60 && (
              <TouchableOpacity>
                <Text
                  className="text-gray-500 ml-2"
                  style={{fontSize: rf(1.7)}}>
                  Resend OTP
                </Text>
              </TouchableOpacity>
            )}
            {timeLeftInSeconds >= 60 && (
              <TouchableOpacity onPress={resendOtp}>
                <Text
                  className="text-indigo-600 ml-2"
                  style={{fontSize: rf(1.7)}}>
                  Resend OTP
                </Text>
              </TouchableOpacity>
            )}
          </View>
          {timeLeftInSeconds < 60 && (
            <View className="h-[4vh] justify-center items-center">
              <Text
                className="flex flex-row justify-center text-defaultText text-center"
                style={{fontSize: rf(1.7)}}>
                You can re-send OTP in {timeLeftForOTPResend}
              </Text>
            </View>
          )}
        </View>
        <View className="w-[95%] mx-auto pb-[2.5vw]">
          <AuthButton
            btnLabel={loading ? 'Verifying...' : 'Verify'}
            onPress={!email ? verifyOtpForLogin : verifyOtp}
            navTo=""
            disabled={loading}
          />
        </View>
      </View>
    </View>
  );
};

export default Otp;
