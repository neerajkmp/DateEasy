import { View, Text, Image, TouchableOpacity, ScrollView, Alert } from 'react-native'
import React, { useState } from 'react'
import EducationImg from '../../../../assets/EducationImg.png';
import AuthButton from '../../../components/AuthButton';
import DropdownMenu from '../../../components/Dropdown';
import callApi from '../../../util/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getCurUser } from '../../../util/getUser';
import { useToast } from "react-native-toast-notifications";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import ProfessionImageComp from '../../../AssetsComponents/ProfessionImageComp';
import { useRoute } from '@react-navigation/native';

export default function Education({ navigation }: any) {
    const route = useRoute(); // Access the route object

    const [selectedProfession, setSelectedProfession] = useState('');
    const [formData, setFormData] = useState(route.params?.formData || {});


    const handleSubmit = async () => {
        const user = await getCurUser();
        console.log(user, "user");

        const parsedUser = user;
        console.log(parsedUser, "parsedUser");

        let tempData = formData;
        if (parsedUser._id) {
            tempData.profession = selectedProfession;
            tempData.userID = parsedUser._id;
        }
        setFormData(tempData);
        try {
            const response = await callApi('/profile/update', tempData, 'POST');
            console.log(response);
            if (response.statusCode === 200) {
                navigation.navigate('KnowYouBetter');
                console.log("done")
            }
            else{
                toast.show('Could not update profile', {
                    type: "danger",
                    placement: "bottom",
                    duration: 2000,
                    offset: 30,
                    animationType: "slide-in",
                  });
            }
            return response;
        } catch (error) {
            console.error('Failed to update profession:', error);
            throw error;
        }
    };

    const onSelect = (item: string) => {
        setSelectedProfession(item);
    };


    return (
        <View className="flex-1 h-full justify-between bg-white">
            
            <View 
                style={{padding: hp('4%')}}
                className="gap-[10px] items-center justify-center flex-col">
                <ProfessionImageComp width={wp('85%')} height={hp('40%')} />
                <Text
                    style={{ fontFamily: 'Satoshi', fontSize: rf(3.2) }}
                    className="font-bold text-center text-gray-800">
                    Tell Us About Your Profession
                </Text>
                <Text 
                    style={{ fontSize: rf(1.8) }}
                    className="text-center text-defaultText ml-14 p-2 w-[70%]">
                    Share your professional background to complete your profile
                </Text>
                <View className="flex flex-col z-20 items-center w-[95%]">
                    <DropdownMenu setSelectedProfession={setSelectedProfession} onSelect={onSelect} items={['School', 'Graduate', 'Post Graduate', 'Employed', 'Self-Employed', 'Other']} />
                </View>
            </View>
            <View className="w-[95%] mx-auto pb-[2.5vw]">
                    <AuthButton btnLabel="Continue" navTo="" navigation={navigation} onPress={handleSubmit} />
            </View>
        </View>
    )
}
