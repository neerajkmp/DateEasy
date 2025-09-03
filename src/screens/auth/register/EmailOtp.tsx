// import React, {useEffect, useState} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   Image,
//   Alert,
// } from 'react-native';
// import OtpHome from '../../../../assets/OtpHome.png';
// import leftArrow from '../../../../assets/leftArrow.png';
// import AuthButton from '../../../components/AuthButton';
// import callApi from '../../../util/api';
// import {getCurUser} from '../../../util/getUser';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const Otp = ({navigation}: any) => {
//   const [otp, setOtp] = useState(['', '', '', '']);
//   const [activeInput, setActiveInput] = useState(0);
//   const [curUser, setCurUser] = useState();
//   const [email, setEmail] = useState('');

//   useEffect(() => {
//     const getEmail = async () => {
//       const user = await getCurUser();
//       setCurUser(user);
//       setEmail(user?.email);
//     };
//     getEmail();
//   }, []);

//   const sendOtp = async (userEmail: any) => {
//     try {
//       const response = await callApi(
//         '/auth/send-email-otp',
//         {email: userEmail},
//         'POST',
//       );
//       if (response.status === 200) {
//         console.log('OTP sent successfully');
//       } else {
//         Alert.alert('Error', response.message || 'Failed to send OTP');
//       }
//     } catch (error) {
//       console.error(error);
//       Alert.alert('Error', 'Failed to send OTP. Please try again later.');
//     }
//   };

//   const VerifyOtpForLogin = async () => {
//     try{
//       const response=await callApi('/auth/verify-email-otp',{email,otp},'POST');
//       if(response.status===200){
//         try {
//           const result = await callApi('/auth/login', {email,otp}, 'POST');
//           if (result.statusCode === 200) {
//             AsyncStorage.setItem('userData', JSON.stringify(result.data));

//             if (!result.data?.isEmailVerified) {
//               sendOtp(email);
//               navigation.navigate('Otp');
//             } else {
//               const userID = result.data.profileID;
//               console.log(userID, 'userID');
//               const profileResponse = await callApi(
//                 '/profile/fetch/id',
//                 {profileID: userID},
//                 'POST',
//               );
//               console.log(profileResponse, 'profile');

//               if (profileResponse.statusCode === 200) {
//                 const profile = profileResponse.data;

//                 if (
//                   !profile.dob ||
//                   !profile.height ||
//                   !profile.location ||
//                   !profile.gender ||
//                   !profile.lookingFor ||
//                   profile.dob === '' ||
//                   profile.bio === '' ||
//                   profile.height === '' ||
//                   profile.location === '' ||
//                   profile.gender === '' ||
//                   profile.lookingFor === ''
//                 ) {
//                   navigation.navigate('SetupInit');
//                 } else {
//                   navigation.navigate('MainStack');
//                 }
//               } else {
//                 Alert.alert('Error', 'Failed to fetch profile details.');
//               }
//             }
//           } else {
//             Alert.alert('Error', result.message || 'Something went wrong');
//           }
//         } catch (error) {
//           Alert.alert('Error', 'Failed to login. Please try again later.');
//         }
//       }
//       }

//     catch(error){

//     }}
//   };

//   const resendOtp = () => {
//     sendOtp(email);
//   };

//   const handleOtpChange = (value: any, index: any) => {
//     let otpArray = [...Otp];
//     otpArray[index] = value;
//     setOtp(otpArray);
//     if (value && index < Otp.length - 1) {
//       setActiveInput(index + 1);
//     }
//   };

//   const handleKeyPress = (e: any, index: any) => {
//     if (e.nativeEvent.key === 'Backspace' && Otp[index] === '') {
//       if (index > 0) {
//         setActiveInput(index - 1);
//       }
//     }
//   };

//   const handleFocus = (index: any) => {
//     setActiveInput(index);
//   };

//   const verifyOtp = async () => {
//     const otpValue = otp.join('');
//     const payload = {
//       email: email,
//       otp: otpValue,
//     };

//     try {
//       const response = await callApi('/auth/verify-email-otp', payload, 'POST');
//       console.log(response);
//       if (response.statusCode === 200) {
//         navigation.navigate('SetupInit');
//         Alert.alert('Success', 'Email verified successfully');
//       } else {
//         Alert.alert('Error', response.message || 'Something went wrong');
//       }
//     } catch (error) {
//       console.error(error);
//       Alert.alert('Error', 'Failed to verify OTP. Please try again later.');
//     }
//   };

//   return (
//     <View className="flex-1 items-center justify-center">
//       <View className="w-full px-6 h-full py-[60px] flex flex-col justify-between">
//         <TouchableOpacity
//           className="absolute top-4 left-4"
//           onPress={() => navigation.goBack()}>
//           <Image source={leftArrow} className="h-9 w-9" resizeMode="contain" />
//         </TouchableOpacity>
//         <View className="mx-auto">
//           <Image source={OtpHome} className="" />
//         </View>
//         <View className="pb-[40px]">
//           <Text className="text-[35px] font-semibold text-center text-black">
//             OTP Verification
//           </Text>
//           <Text className="text-center text-blue-500 mt-2">
//             Enter The OTP Sent on{' '}
//             <Text className="font-semibold">
//               {email?.slice(0, 3)}*****{email?.slice(-3)}
//             </Text>
//           </Text>
//           <TouchableOpacity>
//             <Text className="text-indigo-600 text-center underline">
//               Edit Email
//             </Text>
//           </TouchableOpacity>
//           <View className="flex flex-row justify-center mt-8 space-x-4">
//             {otp.map((digit, index) => (
//               <TextInput
//                 key={index}
//                 value={digit}
//                 onChangeText={value => handleOtpChange(value, index)}
//                 keyboardType="numeric"
//                 maxLength={1}
//                 className="w-12 h-12 text-center border border-inputBg2 text-xl rounded-xl bg-inputBg2"
//                 onKeyPress={e => handleKeyPress(e, index)}
//                 onFocus={() => handleFocus(index)}
//                 autoFocus={index === activeInput}
//               />
//             ))}
//           </View>
//           <View className="flex flex-row justify-center mt-4">
//             <Text className="flex flex-row justify-center mt-4 text-defaultText">
//               Didn't receive the OTP?
//             </Text>
//             <TouchableOpacity onPress={resendOtp}>
//               <Text className="text-indigo-600 ml-2 mt-4">Resend OTP</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//         <View className="">
//           <AuthButton btnLabel="Verify" onPress={verifyOtp} navTo="" />
//         </View>
//       </View>
//     </View>
//   );
// };

// export default Otp;
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import OtpHome from '../../../../assets/OtpHome.png';
import leftArrow from '../../../../assets/leftArrow.png';
import AuthButton from '../../../components/AuthButton';
import callApi from '../../../util/api';
import {getCurUser} from '../../../util/getUser';
import AsyncStorage from '@react-native-async-storage/async-storage';

const EmailOtp = ({navigation, route}) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [activeInput, setActiveInput] = useState(0);
  const [curUser, setCurUser] = useState();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false); // For loading state
  const useremail = route?.params?.email;
  const isforgotemail = route?.params?.flag;
  const forgotemail = route?.params?.forgotemail;

  useEffect(() => {
    const getEmail = async () => {
      const user = await getCurUser();
      setCurUser(user?.user);
      setEmail(user?.email);
    };
    getEmail();
  }, []);
  const sendOtp = async (userEmail: any) => {
    try {
      const response = await callApi(
        '/auth/send-email-otp',
        {email: userEmail, isforgotemail: false},
        'POST',
      );
      if (response.status === 200) {
        console.log('OTP sent successfully'); 
      } else {
        Alert.alert('Error', response.message || 'Failed to send OTP');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to send OTP. Please try again later.');
    }
  };

  const resendOtp = () => {
    sendOtp(email);
  };

  const handleOtpChange = (value: any, index: any) => {
    let otpArray = [...otp];
    otpArray[index] = value;
    setOtp(otpArray);
    if (value && index < otp.length - 1) {
      setActiveInput(index + 1);
    }
  };

  const handleKeyPress = (e: any, index: any) => {
    if (e.nativeEvent.key === 'Backspace' && otp[index] === '') {
      if (index > 0) {
        setActiveInput(index - 1);
      }
    }
  };

  const handleFocus = (index: any) => {
    setActiveInput(index);
  };

  const verifyOtp = async () => {
    const otpValue = otp.join('');
    console.log(otpValue);
    console.log(isforgotemail);
    console.log(forgotemail);
    const payload = {
      email: email || forgotemail,
      otp: otpValue,
    };

    try {
      const response = await callApi('/auth/verify-email-otp', payload, 'POST');
      console.log(response);
      if (response.statusCode === 200) {
        Alert.alert('Success', 'Email verified successfully');
        if (isforgotemail) {
          navigation.navigate('ResetPassword', {forgotemail: forgotemail});
        } else {
          navigation.navigate('SetupInit');
        }
      } else {
        Alert.alert('Error', response.message || 'Something went wrong');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to verify OTP. Please try again later.');
    }
  };

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <View className="w-full px-6 h-full py-[60px] flex flex-col justify-between">
        <TouchableOpacity
          className="absolute top-4 left-4"
          onPress={() => navigation.goBack()}>
          <Image source={leftArrow} className="h-9 w-9" resizeMode="contain" />
        </TouchableOpacity>
        <View className="mx-auto">
          <Image source={OtpHome} className="" />
        </View>
        <View className="pb-[40px]">
          <Text className="text-[35px] font-semibold text-center text-black">
            OTP Verification
          </Text>
          <Text className="text-center text-blue-500 mt-2">
            Enter The OTP Sent on{' '}
            <Text className="font-semibold">
              {email?.slice(0, 3)}*****{email?.slice(-3)}
            </Text>
          </Text>
          <TouchableOpacity>
            <Text className="text-indigo-600 text-center underline">
              Edit Email
            </Text>
          </TouchableOpacity>
          <View className="flex flex-row justify-center mt-8 space-x-4">
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                value={digit}
                onChangeText={value => handleOtpChange(value, index)}
                keyboardType="numeric"
                maxLength={1}
                className="w-12 h-12 text-center border border-inputBg2 text-xl rounded-xl bg-inputBg2"
                onKeyPress={e => handleKeyPress(e, index)}
                onFocus={() => handleFocus(index)}
                autoFocus={index === activeInput}
              />
            ))}
          </View>
          <View className="flex flex-row justify-center mt-4">
            <Text className="flex flex-row justify-center mt-4 text-defaultText">
              Didn't receive the OTP?
            </Text>
            <TouchableOpacity onPress={resendOtp}>
              <Text className="text-indigo-600 ml-2 mt-4">Resend OTP</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View className="">
          <AuthButton
            btnLabel={loading ? 'Verifying...' : 'Verify'}
            onPress={verifyOtp}
            navTo=""
            disabled={loading} // Disable button during loading
          />
        </View>
      </View>
    </View>
  );
};
export default EmailOtp;
