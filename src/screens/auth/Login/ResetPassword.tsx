import React, {useState} from 'react';
import {View, TextInput, Button, Text, StyleSheet, Alert, ScrollView} from 'react-native';
import callApi from '../../../util/api';
import GradientBackground from '../../../components/GradientBackground';
import {TouchableOpacity} from 'react-native-gesture-handler';
import AuthButton from '../../../components/AuthButton';
import BackButton from '../../../components/BackButton';
import ForgotPassImageComp from '../../../AssetsComponents/ForgotPassImageComp';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import InputField from '../../../components/InputField';
import Icon2 from 'react-native-vector-icons/MaterialIcons';

const ResetPassword = ({navigation, route}) => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [alerted, setAlerted] = useState(false);  
  const [alertMessage, setAlertMessage] = useState("");  
  const [isPasswordVisible, setIsPasswordVisible] = useState(true);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(true);
  const email = route.params?.forgotemail;

  const handleSetConfirmPassword = async (data) => {
    setConfirmPassword(data);
    if(newPassword && confirmPassword)
    {
      setAlerted(false);
      setAlertMessage("");
    }
  };
  const handleSetNewPassword = async (data) => {
    setNewPassword(data);
    if(newPassword && confirmPassword)
    {
      setAlerted(false);
      setAlertMessage("");
    }
  };
  const handleResetPassword = async () => {
    if (!newPassword || !confirmPassword) {
      setAlerted(true);
      setAlertMessage("All fields are required !");
      return;
    }

    if (newPassword !== confirmPassword) {
      setAlerted(true);
      setAlertMessage("Passwords do not match !");
      return;
    }

    try {
      console.log(email, newPassword);
      const response = await callApi(
        '/auth/forget-password',
        {
          email: email,
          newPassword: newPassword,
        },
        'POST',
      );
      if (response.statusCode === 200) {
        setTimeout(() => {
          navigation.replace('AuthStack');
        }, 1000);
      } else {
        Alert.alert('Error', response.message || 'Failed to reset password.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again later.');
    }
  };
  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };
  const toggleConfirmPasswordVisibility = () => {
    setIsConfirmPasswordVisible(!isConfirmPasswordVisible);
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
            <View className="">

              <Text 
                className="font-semibold text-center text-black"  
                style={{ fontSize: rf(3.5), marginVertical: hp('3%')}}>
                Reset Password
              </Text>

              <View className="flex flex-row">
                <InputField
                    pl="Create New Password"
                    handleChange={(value: any) => handleSetNewPassword(value)}
                    value={newPassword}
                    secureTextEntry={isPasswordVisible}
                    alerted={alerted && newPassword == ''}
                  />
                  { newPassword!="" && <View
                    style={{marginLeft: -wp('12%'), height: hp('6%')}} 
                    className='flex justify-center items-center' >
                    <TouchableOpacity 
                      style={{ aspectRatio: 1, }} 
                      className='h-[100%] justify-center items-center rounded-lg' 
                      onPress={togglePasswordVisibility}>
                      <Icon2
                        name={isPasswordVisible ? 'visibility-off' : 'visibility'}
                        size={24}
                        color="gray"
                      />
                    </TouchableOpacity>
                  </View>}
              </View>
              <View className="flex flex-row">
                <InputField
                    pl="Re-enter new password"
                    handleChange={(value: any) => handleSetConfirmPassword(value)}
                    value={confirmPassword}
                    secureTextEntry={isConfirmPasswordVisible}
                    alerted={alerted && confirmPassword == ''}
                  />
                  { confirmPassword!="" && <View
                    style={{marginLeft: -wp('12%'), height: hp('6%')}} 
                    className='flex justify-center items-center' >
                    <TouchableOpacity 
                      style={{ aspectRatio: 1, }} 
                      className='h-[100%] justify-center items-center rounded-lg' 
                      onPress={toggleConfirmPasswordVisibility}>
                      <Icon2
                        name={isConfirmPasswordVisible ? 'visibility-off' : 'visibility'}
                        size={24}
                        color="gray"
                      />
                    </TouchableOpacity>
                  </View>}
              </View>
              { alertMessage!="" &&  
                <Text style={{ fontSize: rf(1.7), color: "#FF0000" }} > 
                  {alertMessage} 
                </Text>
              }
            </View>
        </ScrollView>

        <View className="w-[95%] mx-auto pb-[2.5vw]">
          <AuthButton btnLabel="Reset Your Password" onPress={handleResetPassword} navTo="" />
        </View>


    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#6200EE',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  message: {
    marginTop: 20,
    fontSize: 16,
    textAlign: 'center',
    color: 'green',
  },
});

export default ResetPassword;
