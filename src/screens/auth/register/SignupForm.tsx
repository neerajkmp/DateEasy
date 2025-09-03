import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions
} from 'react-native';
import CheckBox from '@react-native-community/checkbox';
import AuthButton from '../../../components/AuthButton';
import InputField from '../../../components/InputField';
import callApi from '../../../util/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon2 from 'react-native-vector-icons/MaterialIcons';
import RegisterImageComp from '../../../AssetsComponents/RegisterImageComp.tsx';
import MyCheckBox from '../../../components/MyCheckBox.tsx';
import BackButton from '../../../components/BackButton.tsx';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import { useToast } from "react-native-toast-notifications";
 
const SignupForm = ({ navigation }: any) => {
  const toast = useToast();
  const [isPasswordVisible, setIsPasswordVisible] = useState(true);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(true);
  const [isCheckBoxSelected, setCheckBoxSelected] = useState(false);
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [containerHeight, setContainerHeight] = useState(Dimensions.get('window').height); // Default to screen height
  const [containerWidth, setContainerWidth] = useState(Dimensions.get('window').width); // Default to screen height
  const ratioBig = (Dimensions.get('window').height / Dimensions.get('window').width) >= 2;
  const [error, setErrors] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const validate = () => {
    let valid = true;
    const newErrors = {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    };

    if (!form.username.trim()) {
      (newErrors.username = 'Name is required'), (valid = false);
    } else if (!/^[A-Za-z\s]+$/.test(form.username)) {
      newErrors.username = 'Name can only contain letters and spaces';
      valid = false;
    }

    if (!form.email.trim()) {
      (newErrors.email = 'Email is required'), (valid = false);
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Invalid email format';
      valid = false;
    }

    if (!form.password.trim()) {
      (newErrors.password = 'Password is required'), (valid = false);
    } else if (form.password.length < 6) {
      newErrors.password = 'password must be atleast 6 characters';
      valid = false;
    }

    if (!form.confirmPassword.trim()) {
      (newErrors.confirmPassword = 'Password is required'), (valid = false);
    } else if (form.confirmPassword != form.password) {
      newErrors.confirmPassword = 'Password does not match';
    }
    setErrors(newErrors);
    return valid;
  };
  const sendOtp = async (userEmail: any) => {
    try {
      console.log(userEmail);
      const response = await callApi(
        '/auth/send-email-otp',
        { email: userEmail, isforgotemail: false },
        'POST',
      );
      if (response.statusCode === 200) {
        console.log('OTP sent successfully');
        toast.show('OTP sent successfully', {
          type: "success",
          placement: "bottom",
          duration: 2000,
          offset: 30,
          animationType: "slide-in",
        });
      } else {
        toast.show(response.message || 'Failed to send OTP', {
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

  // Function to handle the registration
  const handleRegister = async () => {
    if (!validate() || form.confirmPassword=="") return;
    const { username, email, password, confirmPassword } = form;
    console.log('username:', username);
    // Basic validation
    if (!username || !email || !password || !confirmPassword) {
      console.log('Form incomplete');
      toast.show("All fields are required!", {
        type: "danger",
        placement: "bottom",
        duration: 2000,
        offset: 30,
        animationType: "slide-in",
      });
      return;
    }
    if (!isCheckBoxSelected) {
      toast.show("Accept Terms & Conditions to continue !", {
        type: "danger",
        placement: "bottom",
        duration: 2000,
        offset: 30,
        animationType: "slide-in",
      });
      return;
    }
    const payload = {
      username,
      email,
      password,
    };
    console.log('Payload:', payload);
    try {
      const result = await callApi('/auth/register', payload, 'POST');
      if (result.statusCode === 201) {
        try {
          await AsyncStorage.setItem('userData', JSON.stringify(result.data.user));
          console.log('User data saved to AsyncStorage');
          sendOtp(email);
          navigation.navigate('Otp', {email: email, forgotPassRedirect: false});
        } catch (e) {
          console.log('Failed to save user data to AsyncStorage', e);
        }
      } else {
        toast.show(result.message || 'Something went wrong', {
          type: "danger",
          placement: "bottom",
          duration: 2000,
          offset: 30,
          animationType: "slide-in",
        });
      }
    } catch (error) {
      console.error(error);
      toast.show("Failed to register. Please try again later.", {
        type: "danger",
        placement: "bottom",
        duration: 2000,
        offset: 30,
        animationType: "slide-in",
      });
    }
  };
  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };
  const toggleConfirmPasswordVisibility = () => {
    setIsConfirmPasswordVisible(!isConfirmPasswordVisible);
  };

  return (
    <ScrollView className="flex-1 bg-white">
      {/* Back Arrow */}
      <BackButton navigation={navigation} />

      {/* Illustration */}
      <View className="items-center mt-12 mb-6">{
        (containerHeight > containerWidth)
          ? <RegisterImageComp height={containerHeight * 0.3} width={containerWidth * 0.8} />
          : <RegisterImageComp height={containerHeight * 0.6} width={containerWidth * 0.8} />
      }</View>

      <View className="px-8 flex flex-col justify-between">
        <View>
          {/* Title */}
          <Text
            style={{ fontSize: ratioBig ? rf(4) : rf(5) }}
            className="text-[#383737] font-semibold text-center mb-2">
            Register Account
          </Text>

          <Text
            className="text-center  text-[#383737] mb-8 ml-1"
            style={{ fontSize: ratioBig ? rf(1.7) : rf(2) }}>
            Register your account to get started with the app
          </Text>

          {/* Full Name Input */}
          <InputField
            pl="Enter Your Full Name"
            handleChange={(value: any) => setForm({ ...form, username: value })}
            value={form.username}
            alerted={error.username ? true : false}
            alertMessage={error.username}
          />

          {/* Email Input */}
          <InputField
            pl="Enter Your Email"
            handleChange={(value: any) => setForm({ ...form, email: value })}
            value={form.email}
            alerted={error.email ? true : false}
            alertMessage={error.email}
          />
          <View className="flex flex-row ">
          {/* Password Input */}
            <InputField
              pl="Enter Your Password"
              handleChange={(value: any) => setForm({ ...form, password: value })}
              secureTextEntry={isPasswordVisible}
              value={form.password}
              alerted={error.password ? true : false}
              alertMessage={error.password}
            />

            { form.password!="" && <View
              style={{marginLeft: -wp('10%'), height: hp('6%')}} 
              className='justify-center ' >
              <TouchableOpacity 
                style={{ aspectRatio: 1, }} 
                className='h-[70%] justify-center items-center rounded-lg' 
                onPress={togglePasswordVisibility}>
                <Icon2
                  name={isPasswordVisible ? 'visibility-off' : 'visibility'}
                  size={24}
                  color="gray"
                />
              </TouchableOpacity>
            </View>}
          </View>
          {/* Confirm Password Input */}
          <View className="flex flex-row ">
            <InputField
              pl="Re-Enter Your Password"
              handleChange={(value: any) =>
                setForm({ ...form, confirmPassword: value })
              }
              secureTextEntry={isConfirmPasswordVisible}
              value={form.confirmPassword}
              alerted={error.confirmPassword ? true : false}
              alertMessage={error.confirmPassword}
            />
            { form.confirmPassword!="" && <View
              style={{marginLeft: -wp('10%'), height: hp('6%')}} 
              className='justify-center ' >
              <TouchableOpacity 
                style={{ aspectRatio: 1, }} 
                className='h-[70%] justify-center items-center rounded-lg' 
                onPress={toggleConfirmPasswordVisibility}>
                <Icon2
                  name={isConfirmPasswordVisible ? 'visibility-off' : 'visibility'}
                  size={24}
                  color="gray"
                />
              </TouchableOpacity>
            </View>}
          </View>

          {/* Terms and Conditions */}
          <View className="flex-row items-start justify-start mb-6">
            <MyCheckBox
              checked={isCheckBoxSelected}
              setChecked={setCheckBoxSelected}
            />
            <View className="flex justify-start items-start mt-1">
              <Text style={{ fontSize: ratioBig ? rf(1.7) : rf(2) }} className="text-sm text-gray-600 pl-3">
                By creating an account, you are accepting{' '}
              </Text>
              <Text className="pl-3 font-semibold text-[#5108C4]">
                Terms & Conditions
              </Text>
            </View>
          </View>
        </View>

        {/* Register Button */}
        <View>
          <AuthButton btnLabel="Register" navTo="" onPress={handleRegister} />
        </View>

        {/* Sign In Link */}
        <View className="flex-row mt-3 mb-5 justify-center">
          <Text className="text-gray-500" style={{ fontSize: ratioBig ? rf(1.7) : rf(2) }} >Already have an account?</Text>
          <TouchableOpacity>
            <Text style={{ fontSize: ratioBig ? rf(1.7) : rf(2) }}
              className="text-[#5108C4] ml-2 font-[500]"
              onPress={() => navigation.navigate('Login')}>
              Sign in
            </Text>
          </TouchableOpacity>
        </View>
      </View >
    </ScrollView >
  );
};


export default SignupForm;
