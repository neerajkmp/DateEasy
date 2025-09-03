import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';
// import { Icon } from 'react-native-vector-icons/MaterialCommunityIcons';
import OtpHome from '../../../../assets/OtpHome.png'
import leftArrow from '../../../../assets/leftArrow.png'
import LinearGradient from 'react-native-linear-gradient';
import AuthButton from '../../../components/AuthButton';
const Otp = ({navigation}:any) => {
    const [Otp, setOtp] = useState(['', '', '', '']);
    const [activeInput, setActiveInput] = useState<number>(0);
    const handleOtpChange = (value: any, index: any) => {
        let otpArray = [...Otp];
        otpArray[index] = value;
        setOtp(otpArray);
        if (value && index < Otp.length - 1) {
            setActiveInput(index + 1);
        }
    }
    const KeyPress = (e: any, index: any) => {
        if (e.nativeEvent.key === 'Backspace' && Otp[index] === '') {
            if (index > 0) {
                setActiveInput(index - 1);
            }
        }
    }
    const Focus = (index: any) => {
        setActiveInput(index);
    }

    const [moNo, setMoNo] = useState('8303996674');
    const[navToAdhaar,setNavToAdhaar]=useState(true);
    return (
        <View className='flex-1 items-center justify-center'>
            <View className='w-full px-6 h-full py-[60px] flex flex-col justify-between'>
                <TouchableOpacity className="absolute top-4 left-4">
                    {/* <Text className="text-5xl text-defaultText">{'<'}</Text> */}
                    {/* <Icon name="chevron-left" size={20} color="black" /> */}
                    <Image source={leftArrow} className='h-9 w-9' resizeMode='contain' />
                </TouchableOpacity>
                <View className='mx-auto'>
                    <Image source={OtpHome} className='' />
                </View>
                <View className="pb-[40px]">
                    <Text className='text-[35px] font-semibold text-center text-black'>OTP verification</Text>
                    <Text className='text-center text-blue-500 mt-2'>
                        Enter The OTP Sent on <Text className='font-semibold'>{moNo.slice(0, 3)}*****{moNo.slice(8, 10)}</Text>
                    </Text>
                    <TouchableOpacity>
                        <Text className="text-indigo-600 text-center underline">Edit Number</Text>
                    </TouchableOpacity>
                    <View className="flex flex-row justify-center mt-8 space-x-4">
                        {Otp.map((digit: any, index: any) => (
                            <TextInput key={index} value={digit} onChangeText={(value) => handleOtpChange(value, index)}
                                keyboardType='numeric' maxLength={1}
                                className="w-12 h-12 text-center border  border-inputBg2 text-xl rounded-xl bg-inputBg2"
                                onKeyPress={(e) => KeyPress(e, index)}
                                onFocus={() => Focus(index)}
                                autoFocus={index === activeInput}
                            />
                        ))}
                    </View>
                    <View className='flex flex-row justify-center mt-4'>
                        <Text className='flex flex-row justify-center mt-4 text-defaultText'>
                            Did't recieve The OTP?
                        </Text>
                        <TouchableOpacity>
                            <Text className='text-indigo-600 ml-2 mt-4'>
                                Resend OTP
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <View className="">
                    <AuthButton btnLabel="Verify" navTo={`SetupInit`} navigation={navigation} />
                </View>
            </View>
        </View>
    );
};
export default Otp;
