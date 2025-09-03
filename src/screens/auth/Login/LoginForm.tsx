import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import React, {useState} from 'react';
import LoginImage from '../../../../assets/LoginImage.png';
import AuthButton from '../../../components/AuthButton';
import InputField from '../../../components/InputField';
import callApi from '../../../util/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LoginImageComp from '../../../AssetsComponents/LoginImageComp.tsx';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import LoginImageSmallComp from '../../../AssetsComponents/LoginImageSmallComp.tsx';
import {useToast} from 'react-native-toast-notifications';

export default function LoginForm({navigation}: any) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(true);
  const toast = useToast();
  const [alerted, setAlerted] = useState(false);
  const [loginWOtp, setLoginWOtp] = useState(false);
  const [form, setForm] = useState({email: '', password: ''});
  const [containerHeight, setContainerHeight] = useState(
    Dimensions.get('window').height,
  ); 
  const [containerWidth, setContainerWidth] = useState(
    Dimensions.get('window').width,
  ); 
  const ratioBig =
    Dimensions.get('window').height / Dimensions.get('window').width >= 2;
  const portraitMode =
    Dimensions.get('window').height > Dimensions.get('window').width;

  const sendOtp = async (userEmail: any, isforgotemail: any) => {
    try {
      const response = await callApi(
        '/auth/send-email-otp',
        { email: userEmail, isforgotemail: isforgotemail },
        'POST',
      );
      console.log(response);
      
      if (response.statusCode === 200) {
        console.log('OTP sent successfully');
        navigation.navigate('Otp', { email: userEmail});
      } else {
        toast.show(response.message || 'Failed to send OTP', {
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
  const handleLoginUsingOTP = async () => {
    const {email} = form;
    console.log(email);
    if(!loginWOtp)
      return;
    if (!email) {
      toast.show('All fields are necessary!', {
        type: 'danger',
        placement: 'bottom',
        duration: 2000,
        offset: 30,
        animationType: 'slide-in',
      });
      setAlerted(true);
      return;
    }
    else
      sendOtp(email, true);

  };
  const handleLogin = async () => {
    console.log('logging in...');

    const {email, password} = form;
    console.log(email, password);

    if (!email || (!loginWOtp && !password)) {
      toast.show('All fields are necessary!', {
        type: 'danger',
        placement: 'bottom',
        duration: 2000,
        offset: 30,
        animationType: 'slide-in',
      });
      setAlerted(true);
      return;
    }
    if (!loginWOtp) {
      try {
        const result = await callApi('/auth/login', { email: email.toLowerCase(), password }, 'POST');
        console.log(result);
        if (result.statusCode === 200) {
          AsyncStorage.setItem('userData', JSON.stringify(result.data));

          if (!result.data?.isEmailVerified) {
            sendOtp(email, false);
            navigation.navigate('EmailOtp');
          } else {
            const userID = result.data.profileID;
            console.log(userID, 'userID');
            const profileResponse = await callApi(
              '/profile/fetch/id',
              {profileID: userID},
              'POST',
            );
            console.log(profileResponse, 'profile');

            if (profileResponse.statusCode === 200) {
              const profile = profileResponse.data; 
              // We will have Paths of those pages, whose data 
              // are not filled by users yet, and then pass this array
              // to pages, so page redirect to next page of this array only.
              // If this is not passed to those pages, 
              // they will work with there static values of next path only.
              let navPath = [];
              if (
                !profile.dob ||
                !profile.height ||
                !profile.location ||
                !profile.gender ||
                !profile.lookingFor ||
                profile.dob === '' ||
                profile.bio === '' ||
                profile.height === '' ||
                profile.location === '' ||
                profile.gender === '' ||
                profile.lookingFor === ''
              ) {
                console.log('Profile incomplete. Redirecting to setup init...');
                navigation.navigate('SetupInit');
              } 

              if (
                !profile.specInterests ||
                profile.specInterests.length === 0
              ) {
                console.log(
                  'No special interests. Redirecting to KnowYouBetter...',
                );
                navPath.push('KnowYouBetter');
              } 
              
              if (
                !profile.userPhotos ||
                profile.userPhotos.length === 0
                ) {
                console.log('No user photos. Redirecting to YourBestShots...');
                navPath.push('YourBestShots');
              } 
              
              if (!profile.interests || profile.interests.length === 0) {
                console.log(
                  'No interests. Redirecting to MultipleInterests...',
                );
                navPath.push('MultipleInterests');
              } 
              
              if (
                !profile.promptsAnswers ||
                profile.promptsAnswers.length === 0
              ) {
                console.log(
                  'No prompts answers. Redirecting to PromptAndAnswers...',
                );
                navPath.push('PromptAndAnswers');
              } 
              if(navPath.length > 0){
                navigation.navigate(navPath[0], { navPath: navPath?.slice(1)});
              }
              else {
                console.log('Profile complete. Redirecting to MainStack...');
                navigation.replace('MainStack');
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
          }
        } else if (result.statusCode === 404) {
          toast.show(result.message, {
            type: "danger",
            placement: "bottom",
            duration: 2000,
            offset: 30,
            animationType: "slide-in",
          });
        } else {
          toast.show(result.message, {
            type: "danger",
            placement: "bottom",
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
    } else {
    }
  };
  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View
        className="flex justify-between"
        style={{
          minHeight: hp('100%'),
        }}>
        <View>
          {containerHeight / containerWidth > 2 ? (
            <LoginImageComp
              width={containerWidth}
              height={containerHeight * 0.5}
            />
          ) : (
            <LoginImageSmallComp
              height={containerHeight / 2}
              width={containerWidth}
            />
          )}
        </View>
        <View
          style={{width: wp('45%'), top: hp('6%'), left: hp('5%')}}
          className="absolute">
          <Text className="text-white text-4xl font-black">Login to</Text>
          <Text className="text-white text-4xl font-black">a lovely</Text>
          <Text className="text-white text-4xl font-black">life.</Text>
          <Text className="text-white text-sm">
            Enter your credentials to get started.
          </Text>
        </View>
        <View
          className={`mx-auto w-full flex flex-col items-center justify-end`}
          style={{
            resizeMode: 'contain',
            paddingTop: hp('5%'),
          }}>
          <View className="w-[85%]">
            <InputField
              pl="Enter Your Email ID"
              handleChange={(value: any) => setForm({...form, email: value})}
              value={form.email}
              alerted={alerted && form.email == ''}
            />
            <View className="flex flex-row ">
              {!loginWOtp && (
                <InputField
                  pl="Enter Your Password"
                  handleChange={(value: any) =>
                    setForm({...form, password: value})
                  }
                  secureTextEntry={isPasswordVisible}
                  value={form.password}
                  alerted={alerted && form.password == ''}
                />
              )}
              { !loginWOtp && form.password!="" && <View
                style={{marginLeft: -wp('10%'), height: hp('6%')}} 
                className='justify-center ' >
                <TouchableOpacity 
                  style={{ aspectRatio: 1, }} 
                  className='h-[70%] justify-center items-center rounded-lg' 
                  onPress={togglePasswordVisibility}>
                  <Icon
                    name={isPasswordVisible ? 'visibility-off' : 'visibility'}
                    size={24}
                    color="gray"
                  />
                </TouchableOpacity>
              </View>}
            </View>
          </View>
          <View
            className="flex-row justify-between w-[82%]"
            style={{marginBottom: hp(4)}}>
            <TouchableOpacity onPress={() => setLoginWOtp(!loginWOtp)}>
              <Text
                className="text-defaultText text-xs"
                style={{fontSize: rf(1.6)}}>
                Or Sign-In using {loginWOtp ? 'Password' : 'OTP'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('EmailInputForgotPassPage')}>
              <Text
                className="text text-[#33A3FF] font-[500]"
                style={{fontSize: rf(1.6)}}>
                Forgot Password?
              </Text>
            </TouchableOpacity>
          </View>
          <View className="w-[85%]">
            <AuthButton
              btnLabel={loginWOtp ? 'Continue' : 'Login'}
              navTo=""
              onPress={!loginWOtp ? handleLogin : () => handleLoginUsingOTP(form.email)}
            />
          </View>
          <View className={`flex-row mt-2 justify-center`}>
            <Text className="text-black" style={{fontSize: rf(1.7)}}>
              Don't have an account?
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
              <Text
                className="text-b-300 text-[#5108C4] font-[500] ml-2"
                style={{fontSize: rf(1.7)}}>
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View
          className={`w-full justify-end`}
          style={{
            paddingTop: hp('5%'),
            paddingBottom: hp('2%'),
          }}>
          <Text
            className="text-center px-7 text-lightGrayText"
            style={{fontSize: rf(1.5)}}>
            By Continue To Login , You Accept Our Company's Term & Conditions
            And Privacy Policies
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
